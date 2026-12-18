const VERSION = '2.0.0'; // Cached on warm isolate reuse

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health check endpoint (GET)
    if (url.pathname === '/health') {
      return Response.json({
        status: 'ok',
        version: VERSION,
        runtime: 'cloudflare-v8-isolate'
      });
    }

    // Event-driven JSON echo endpoint (POST)
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    const body = await request.json();
    return Response.json({
      received: body,
      authenticated: Boolean(env.API_KEY)
    });
  }
};