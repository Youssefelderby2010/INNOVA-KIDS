import { handleInnovaAiChat } from '../../../src/lib/innovaAiServer';

interface CloudflarePagesEnv {
  GEMINI_API_KEY?: string;
}

interface CloudflarePagesContext {
  request: Request;
  env: CloudflarePagesEnv;
}

const MAX_BODY_BYTES = 16_384;

function jsonResponse(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(
  context: CloudflarePagesContext
): Promise<Response> {
  const { request, env } = context;

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse(
      {
        ok: false,
        errorCode: 'INVALID_INPUT',
        errorMessage: 'Request payload is too large.',
      },
      413
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse(
      {
        ok: false,
        errorCode: 'INVALID_INPUT',
        errorMessage: 'Request body must be valid JSON.',
      },
      400
    );
  }

  const clientIp =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'cf-client';

  const result = await handleInnovaAiChat({
    rawBody,
    clientIp,
    apiKey: env.GEMINI_API_KEY,
  });

  return jsonResponse(result.body, result.status);
}

export async function onRequest(): Promise<Response> {
  return jsonResponse(
    {
      ok: false,
      errorCode: 'INVALID_INPUT',
      errorMessage: 'Method not allowed. Use POST /api/ai/chat.',
    },
    405
  );
}
