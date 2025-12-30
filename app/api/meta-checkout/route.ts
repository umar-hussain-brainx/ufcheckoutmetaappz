import { NextRequest, NextResponse } from 'next/server';

// In-memory store for requests (in production, use a database)
let requestLogs: Array<{
  id: string;
  timestamp: string;
  method: string;
  headers: Record<string, string>;
  body: any;
  query: Record<string, string>;
}> = [];

export async function GET(request: NextRequest) {
  // Return all logs for debugging
  return NextResponse.json({
    success: true,
    count: requestLogs.length,
    logs: requestLogs.slice(-50), // Last 50 requests
  });
}

export async function POST(request: NextRequest) {
  try {
    const timestamp = new Date().toISOString();
    const id = Date.now().toString();
    
    // Get all headers
    const headers: Record<string, string> = {};
    request.headers.forEach((value, key) => {
      headers[key] = value;
    });

    // Get query parameters
    const query: Record<string, string> = {};
    request.nextUrl.searchParams.forEach((value, key) => {
      query[key] = value;
    });

    // Get request body
    let body: any = null;
    try {
      const contentType = request.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        body = await request.json();
      } else if (contentType.includes('application/x-www-form-urlencoded')) {
        const formData = await request.formData();
        body = Object.fromEntries(formData);
      } else if (contentType.includes('text/')) {
        body = await request.text();
      } else {
        // Try to get as text first, then JSON
        const text = await request.text();
        try {
          body = JSON.parse(text);
        } catch {
          body = text;
        }
      }
    } catch (error) {
      body = { error: 'Could not parse body', raw: await request.text() };
    }

    // Store the request
    const logEntry = {
      id,
      timestamp,
      method: 'POST',
      headers,
      body,
      query,
    };

    requestLogs.push(logEntry);
    
    // Keep only last 100 requests in memory
    if (requestLogs.length > 100) {
      requestLogs = requestLogs.slice(-100);
    }

    // Log to console for debugging
    console.log('=== Meta Checkout Request ===');
    console.log('Timestamp:', timestamp);
    console.log('Headers:', JSON.stringify(headers, null, 2));
    console.log('Query:', JSON.stringify(query, null, 2));
    console.log('Body:', JSON.stringify(body, null, 2));
    console.log('===========================');

    // Return success response to Meta
    // Meta expects a 200 status with a valid response
    return NextResponse.json({
      success: true,
      message: 'Request received',
      requestId: id,
      timestamp,
    }, { status: 200 });

  } catch (error: any) {
    console.error('Error processing Meta checkout request:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Unknown error',
    }, { status: 500 });
  }
}

// Handle other HTTP methods
export async function PUT(request: NextRequest) {
  return handleRequest(request, 'PUT');
}

export async function PATCH(request: NextRequest) {
  return handleRequest(request, 'PATCH');
}

export async function DELETE(request: NextRequest) {
  return handleRequest(request, 'DELETE');
}

async function handleRequest(request: NextRequest, method: string) {
  try {
    const timestamp = new Date().toISOString();
    const id = Date.now().toString();
    
    const headers: Record<string, string> = {};
    request.headers.forEach((value, key) => {
      headers[key] = value;
    });

    const query: Record<string, string> = {};
    request.nextUrl.searchParams.forEach((value, key) => {
      query[key] = value;
    });

    let body: any = null;
    try {
      const contentType = request.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        body = await request.json();
      } else {
        body = await request.text();
      }
    } catch (error) {
      body = { error: 'Could not parse body' };
    }

    const logEntry = {
      id,
      timestamp,
      method,
      headers,
      body,
      query,
    };

    requestLogs.push(logEntry);
    
    if (requestLogs.length > 100) {
      requestLogs = requestLogs.slice(-100);
    }

    console.log(`=== Meta Checkout Request (${method}) ===`);
    console.log('Timestamp:', timestamp);
    console.log('Headers:', JSON.stringify(headers, null, 2));
    console.log('Query:', JSON.stringify(query, null, 2));
    console.log('Body:', JSON.stringify(body, null, 2));
    console.log('===========================');

    return NextResponse.json({
      success: true,
      message: 'Request received',
      requestId: id,
      timestamp,
    }, { status: 200 });

  } catch (error: any) {
    console.error(`Error processing Meta checkout request (${method}):`, error);
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Unknown error',
    }, { status: 500 });
  }
}

