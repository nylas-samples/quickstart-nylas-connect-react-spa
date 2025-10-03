import { useEffect, useState } from 'react';
import { NylasConnect, type ConnectResult } from '@nylas/connect';

// Initialize Nylas Connect with your Client ID
const nylas = new NylasConnect({
  clientId: import.meta.env.VITE_NYLAS_CLIENT_ID || 'YOUR_CLIENT_ID',
  redirectUri: window.location.origin,
  apiUrl: import.meta.env.VITE_NYLAS_API_URL || 'https://api.us.nylas.com',
});

function App() {
  const [grant, setGrant] = useState<ConnectResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nylasConnect, setNylasConnect] = useState<NylasConnect | null>(null);

  // ============================================================
  // NYLAS CONNECT SETUP - Step 1: Initialize & Listen to Events
  // ============================================================
  useEffect(() => {
    const initializeNylas = async () => {
      setNylasConnect(nylas);

      // ============================================================
      // NYLAS CONNECT - Step 2: Subscribe to Connection Events
      // ============================================================
      // The SDK emits events for all authentication and session changes.
      // Available events include:
      // - Authentication: CONNECT_SUCCESS, CONNECT_ERROR, CONNECT_CANCELLED
      // - Session: SESSION_RESTORED, SESSION_EXPIRED, SIGNED_IN, SIGNED_OUT
      // - Token: TOKEN_REFRESHED, TOKEN_REFRESH_ERROR
      // - Popup: CONNECT_POPUP_OPENED, CONNECT_POPUP_CLOSED
      // See: https://developer.nylas.com/docs/v3/connect/events/
      
      const unsubscribe = nylas.onConnectStateChange((event, session) => {
        console.log('Nylas Connect Event:', event, session);

        // Handle successful authentication
        if (event === 'CONNECT_SUCCESS' && session) {
          setGrant(session);
          setIsLoading(false);
          setError(null);
        }
        
        // Handle authentication errors
        else if (event === 'CONNECT_ERROR') {
          setError('Failed to connect. Please try again.');
          setIsLoading(false);
        }
        
        // Handle cancelled authentication
        else if (event === 'CONNECT_CANCELLED') {
          setError('Connection cancelled.');
          setIsLoading(false);
        }
        
        // Handle user sign out
        else if (event === 'SIGNED_OUT') {
          setGrant(null);
          setError(null);
        }
        
        // Handle session restoration (e.g., page refresh)
        else if (event === 'SESSION_RESTORED' && session) {
          setGrant(session);
        }
        
        // Handle expired sessions
        else if (event === 'SESSION_EXPIRED') {
          setGrant(null);
          setError('Session expired. Please sign in again.');
        }
      });

      // Handle OAuth callback on page load (this checks for existing session too)
      try {
        const existingSession = await nylas.callback();
        // If there's an existing session, set it immediately
        if (existingSession) {
          setGrant(existingSession);
        }
      } catch (error) {
        console.error('Callback error:', error);
      }

      // Cleanup: unsubscribe when component unmounts
      return unsubscribe;
    };

    const unsubscribePromise = initializeNylas();

    return () => {
      unsubscribePromise.then(unsubscribe => unsubscribe());
    };
  }, []);

  // ============================================================
  // NYLAS CONNECT - Step 3: Connect & Disconnect Handlers
  // ============================================================
  const handleConnect = async () => {
    if (!nylasConnect) return;

    setIsLoading(true);
    setError(null);

    // Open authentication popup - state updates via event listener
    nylasConnect.connect({ method: 'popup' }).catch((err) => {
      setError(err.message || 'Connection failed');
      setIsLoading(false);
    });
  };

  const handleDisconnect = () => {
    // Logout - state updates via event listener
    nylasConnect?.logout();
  };

  // ============================================================
  // UI RENDERING
  // ============================================================

  // Success view when grant exists
  if (grant) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-emerald-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            <h1 className="text-2xl font-semibold text-center text-white mb-8">
              Connected Successfully
            </h1>

            <div className="space-y-3 mb-8">
              {grant.grantInfo?.name && (
                <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
                  <p className="text-xs text-gray-500 mb-1">Name</p>
                  <p className="text-sm text-white">{grant.grantInfo?.familyName}</p>
                </div>
              )}
              
              {grant.grantInfo?.email && (
                <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
                  <p className="text-xs text-gray-500 mb-1">Email</p>
                  <p className="text-sm text-white">{grant.grantInfo.email}</p>
                </div>
              )}

              <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
                <p className="text-xs text-gray-500 mb-1">Grant ID</p>
                <p className="text-xs text-gray-400 font-mono break-all">{grant.grantId}</p>
              </div>
            </div>

            <button
              onClick={handleDisconnect}
              className="w-full bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-all duration-200 border border-[#3a3a3a] hover:border-[#4a4a4a]"
            >
              Disconnect
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Initial view with connect button
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-white mb-3">
            Nylas Connect
          </h1>
          <p className="text-sm text-gray-500">
            Connect your email in one click
          </p>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-8">
          {error && (
            <div className="mb-6 bg-red-500/5 border border-red-500/20 rounded-lg p-3">
              <p className="text-red-400 text-xs">
                {error}
              </p>
            </div>
          )}

          <button
            onClick={handleConnect}
            disabled={isLoading || !nylasConnect}
            className="w-full bg-white hover:bg-gray-100 disabled:bg-[#2a2a2a] disabled:cursor-not-allowed text-black disabled:text-gray-600 font-medium py-2.5 px-4 rounded-lg transition-all duration-200 text-sm"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Connecting...
              </span>
            ) : (
              'Connect with Nylas'
            )}
          </button>

          <p className="mt-4 text-xs text-gray-600 text-center">
            Powered by <code className="text-gray-500">@nylas/connect</code>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
