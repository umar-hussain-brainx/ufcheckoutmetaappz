'use client';

import { useState, useEffect } from 'react';

interface RequestLog {
  id: string;
  timestamp: string;
  method: string;
  headers: Record<string, string>;
  body: any;
  query: Record<string, string>;
}

export default function Home() {
  const [logs, setLogs] = useState<RequestLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState<RequestLog | null>(null);

  const fetchLogs = async () => {
    try {
      const response = await fetch('/api/meta-checkout');
      const data = await response.json();
      if (data.logs) {
        setLogs(data.logs.reverse()); // Show newest first
      }
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    // Refresh every 5 seconds
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  const getWebhookUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/api/meta-checkout`;
    }
    return '/api/meta-checkout';
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Meta Checkout Webhook Handler</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        This endpoint receives requests from Facebook Meta when users add items to cart.
      </p>

      <div style={{ 
        background: '#f5f5f5', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginBottom: '2rem',
        border: '1px solid #ddd'
      }}>
        <h2 style={{ marginTop: 0, fontSize: '1.1rem' }}>Webhook URL</h2>
        <code style={{ 
          background: 'white', 
          padding: '0.5rem 1rem', 
          display: 'block', 
          borderRadius: '4px',
          wordBreak: 'break-all',
          border: '1px solid #ddd'
        }}>
          {getWebhookUrl()}
        </code>
        <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
          Add this URL to your Facebook Meta app's custom checkout URL field.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0 }}>Received Requests ({logs.length})</h2>
            <button
              onClick={fetchLogs}
              style={{
                padding: '0.5rem 1rem',
                background: '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : logs.length === 0 ? (
            <div style={{ 
              padding: '2rem', 
              textAlign: 'center', 
              background: '#f9f9f9', 
              borderRadius: '8px',
              border: '1px solid #ddd'
            }}>
              <p style={{ color: '#666' }}>No requests received yet.</p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>
                Once you add the webhook URL to your Meta app, requests will appear here.
              </p>
            </div>
          ) : (
            <div style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              {logs.map((log) => (
                <div
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  style={{
                    padding: '1rem',
                    borderBottom: '1px solid #eee',
                    cursor: 'pointer',
                    background: selectedLog?.id === log.id ? '#e3f2fd' : 'white',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedLog?.id !== log.id) {
                      e.currentTarget.style.background = '#f5f5f5';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedLog?.id !== log.id) {
                      e.currentTarget.style.background = 'white';
                    }
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <strong style={{ color: '#0070f3' }}>{log.method}</strong>
                      <span style={{ marginLeft: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <span style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      background: '#f0f0f0',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px'
                    }}>
                      {log.id}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedLog && (
          <div style={{ 
            flex: 1, 
            background: '#f9f9f9', 
            padding: '1.5rem', 
            borderRadius: '8px',
            border: '1px solid #ddd',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <h3 style={{ marginTop: 0 }}>Request Details</h3>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#666' }}>Timestamp</h4>
              <code style={{ 
                background: 'white', 
                padding: '0.5rem', 
                display: 'block', 
                borderRadius: '4px',
                fontSize: '0.9rem'
              }}>
                {selectedLog.timestamp}
              </code>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#666' }}>Query Parameters</h4>
              <pre style={{ 
                background: 'white', 
                padding: '1rem', 
                borderRadius: '4px',
                overflow: 'auto',
                fontSize: '0.85rem',
                border: '1px solid #ddd'
              }}>
                {JSON.stringify(selectedLog.query, null, 2)}
              </pre>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#666' }}>Headers</h4>
              <pre style={{ 
                background: 'white', 
                padding: '1rem', 
                borderRadius: '4px',
                overflow: 'auto',
                fontSize: '0.85rem',
                border: '1px solid #ddd',
                maxHeight: '200px'
              }}>
                {JSON.stringify(selectedLog.headers, null, 2)}
              </pre>
            </div>

            <div>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#666' }}>Body</h4>
              <pre style={{ 
                background: 'white', 
                padding: '1rem', 
                borderRadius: '4px',
                overflow: 'auto',
                fontSize: '0.85rem',
                border: '1px solid #ddd',
                maxHeight: '400px'
              }}>
                {JSON.stringify(selectedLog.body, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

