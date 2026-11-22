import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url, method = 'GET', headers = {}, body = null } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const startTime = Date.now();
    const fetchOptions: RequestInit = {
      method,
      headers: {
        'User-Agent': 'TaskBot-OS-Agent/1.0',
        ...headers,
      },
      cache: 'no-store',
    };

    if (method !== 'GET' && body) {
      fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
    }

    const response = await fetch(url, fetchOptions);
    const latency = Date.now() - startTime;
    const contentType = response.headers.get('content-type') || '';

    let responseData: any;
    if (contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    return NextResponse.json({
      success: true,
      status: response.status,
      statusText: response.statusText,
      latencyMs: latency,
      data: responseData,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Proxy request failed', details: error.message },
      { status: 502 }
    );
  }
}
