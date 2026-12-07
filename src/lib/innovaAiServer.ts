import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { Language } from '../data/curriculumData';
import {
  buildSystemInstruction,
  ChatApiResponse,
  checkChildSafety,
  validateChatRequest,
} from './innovaAiShared';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();

  // Opportunistic cleanup to keep in-memory map bounded
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) {
        rateBuckets.delete(key);
      }
    }
  }

  const existing = rateBuckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

function getDefaultFollowUps(lang: Language, mode: 'student' | 'teacher'): string[] {
  if (mode === 'teacher') {
    return lang === 'ar'
      ? [
          'اقترح نشاطًا عمليًا للدرس الحالي',
          'أعدّ سؤالًا لتقييم الفهم',
          'كيف أربط الدرس بمشروع الوحدة؟',
        ]
      : [
          'Suggest a hands-on activity for this lesson',
          'Prepare a quick check-for-understanding question',
          'How does this connect to the unit capstone?',
        ];
  }

  return lang === 'ar'
    ? [
        'أعطني الخطوة التالية',
        'اختبر فهمي بسؤال بسيط',
        'ساعدني أطبق هذا في مشروع',
      ]
    : [
        'Show me the next step',
        'Test my understanding with a quick question',
        'Help me apply this in a project',
      ];
}

export interface ServerChatResult {
  status: number;
  body: ChatApiResponse;
}

export async function handleInnovaAiChat(params: {
  rawBody: unknown;
  clientIp: string;
  apiKey?: string;
}): Promise<ServerChatResult> {
  const { rawBody, clientIp, apiKey } = params;

  // 1. Validate request payload before anything else
  const validation = validateChatRequest(rawBody);
  if (!validation.ok) {
    return {
      status: 400,
      body: {
        ok: false,
        errorCode: 'INVALID_INPUT',
        errorMessage: validation.errorMessage,
      },
    };
  }

  const { message, lang, mode, context, branchId, history } = validation.data;

  // 2. Per-client rate limiting
  if (isRateLimited(clientIp || 'unknown')) {
    return {
      status: 429,
      body: {
        ok: false,
        errorCode: 'RATE_LIMITED',
        errorMessage:
          lang === 'ar'
            ? 'أرسلت عدة رسائل بسرعة كبيرة. انتظر لحظة قصيرة ثم حاول مرة أخرى.'
            : 'You sent several messages too quickly. Please wait a moment and try again.',
      },
    };
  }

  // 3. Child safety guardrails (runs before upstream AI call)
  const safety = checkChildSafety(message, lang);
  if (safety.blocked && safety.reply) {
    return {
      status: 200,
      body: {
        ok: true,
        source: 'safety_guard',
        reply: safety.reply,
        suggestions: safety.suggestions ?? getDefaultFollowUps(lang, mode),
      },
    };
  }

  // 4. Verify server-side API key configuration (never leak or log the key)
  const trimmedKey = typeof apiKey === 'string' ? apiKey.trim() : '';
  if (!trimmedKey || trimmedKey === 'MY_GEMINI_API_KEY') {
    return {
      status: 503,
      body: {
        ok: false,
        errorCode: 'API_KEY_NOT_CONFIGURED',
        errorMessage:
          lang === 'ar'
            ? 'خدمة الذكاء الاصطناعي المباشرة غير مفعّلة حاليًا (مفتاح GEMINI_API_KEY غير مضبوط على الخادم). يمكنك الاستمرار في الوضع الإرشادي المحلي المرتبط بالمنهج.'
            : 'Live AI service is not configured on the server (GEMINI_API_KEY is not set). You can continue using the curriculum-grounded Local Guided Mode.',
      },
    };
  }

  // 5. Call Gemini via official @google/genai SDK (server-side only)
  try {
    const ai = new GoogleGenAI({
      apiKey: trimmedKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = buildSystemInstruction(
      context,
      mode,
      branchId,
      lang
    );

    const contents = [
      ...(history ?? []).map((item) => ({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: item.text }],
      })),
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const response = await ai.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      contents,
      config: {
        systemInstruction,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    const replyText = response.text?.trim();
    if (!replyText) {
      return {
        status: 502,
        body: {
          ok: false,
          errorCode: 'PROVIDER_ERROR',
          errorMessage:
            lang === 'ar'
              ? 'لم نتمكن من استلام إجابة واضحة الآن. يمكنك إعادة المحاولة أو استخدام الوضع الإرشادي المحلي.'
              : 'No response was returned just now. You can retry or continue with Local Guided Mode.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        source: 'gemini',
        reply: replyText,
        suggestions: getDefaultFollowUps(lang, mode),
      },
    };
  } catch (err: unknown) {
    // Never log API keys, credentials, or personal conversation text
    const statusCandidate =
      err && typeof err === 'object' && 'status' in err
        ? Number((err as { status?: unknown }).status)
        : 502;

    if (statusCandidate === 401 || statusCandidate === 403) {
      return {
        status: 503,
        body: {
          ok: false,
          errorCode: 'API_KEY_NOT_CONFIGURED',
          errorMessage:
            lang === 'ar'
              ? 'مفتاح GEMINI_API_KEY على الخادم غير صالح أو يفتقر للصلاحية المطلوبة. يمكنك الاستمرار في الوضع الإرشادي المحلي حتى يتم تحديث المفتاح في إعدادات الأسرار.'
              : 'The server GEMINI_API_KEY is invalid or lacks permission. You can continue using Local Guided Mode until the key is updated in Secrets.',
        },
      };
    }

    if (statusCandidate === 429) {
      return {
        status: 429,
        body: {
          ok: false,
          errorCode: 'RATE_LIMITED',
          errorMessage:
            lang === 'ar'
              ? 'تم الوصول مؤقتًا إلى حد استخدام خدمة الذكاء الاصطناعي. يمكنك إعادة المحاولة بعد قليل أو استخدام الوضع الإرشادي المحلي.'
              : 'The AI service quota is temporarily reached. Please try again shortly or use Local Guided Mode.',
        },
      };
    }

    return {
      status: 502,
      body: {
        ok: false,
        errorCode: 'PROVIDER_ERROR',
        errorMessage:
          lang === 'ar'
            ? 'تعذّر الاتصال بخدمة الذكاء الاصطناعي مؤقتًا. يمكنك الضغط على «إعادة المحاولة» أو المتابعة في الوضع الإرشادي المحلي.'
            : 'Could not reach the AI service right now. You can tap Retry or continue in Local Guided Mode.',
      },
    };
  }
}
