# Nylas Connect Events Reference

The `@nylas/connect` SDK emits events for all authentication and session state changes. This allows you to build reactive UIs that respond to connection state automatically.

## Usage

```typescript
const unsubscribe = nylas.onConnectStateChange((event, session) => {
  console.log('Event:', event);
  console.log('Session:', session);
  
  // Handle events...
});

// Don't forget to unsubscribe when done
return () => unsubscribe();
```

---

## Event Categories

### 🔐 Authentication Flow Events

**`CONNECT_STARTED`**
- NylasConnect.connect() was called
- Use case: Show loading state, start analytics tracking

**`CONNECT_REDIRECT`**
- The user was redirected to the OAuth provider
- Use case: Track redirect events

**`CONNECT_POPUP_OPENED`**
- The pop-up authentication window opened
- Use case: Show instructions to user

**`CONNECT_POPUP_CLOSED`**
- The pop-up authentication window closed
- Use case: Clear any popup-related UI

**`CONNECT_CALLBACK_RECEIVED`**
- The callback URL was processed
- Use case: Show processing state

**`CONNECT_SUCCESS`** ✅
- The authentication flow completed successfully
- Session object contains grant information
- Use case: Update UI, save grant info, redirect to dashboard

**`CONNECT_ERROR`** ❌
- The authentication flow failed
- Use case: Show error message, retry option

**`CONNECT_CANCELLED`** 🚫
- The authentication flow was cancelled by user
- Use case: Clear loading states, show cancellation message

---

### 🔄 Session Management Events

**`SESSION_RESTORED`** 🔓
- An existing session was found on initialization
- Session object available
- Use case: Restore user state on app load

**`SESSION_EXPIRED`** ⏰
- A session expired
- Use case: Show re-authentication prompt

**`SESSION_INVALID`** ⚠️
- A session became invalid
- Use case: Force re-authentication

**`SIGNED_IN`** ✅
- A grant was authenticated successfully and connected to Nylas
- Use case: Track successful sign-ins, show welcome message

**`SIGNED_OUT`** 👋
- A grant was signed out from Nylas
- Use case: Clear user data, redirect to login page

---

### 🎫 Token Management Events

**`TOKEN_REFRESHED`** 🔄
- The access token was refreshed
- Use case: Log token refresh for debugging

**`TOKEN_REFRESH_ERROR`** ❌
- Token refresh failed
- Use case: Prompt re-authentication

**`TOKEN_VALIDATION_ERROR`** ⚠️
- Token validation failed
- Use case: Handle invalid tokens, force sign-in

---

### 👤 Grant and Profile Events

**`GRANT_UPDATED`** 🔄
- Information about the grant changed
- Use case: Update displayed user information

**`GRANT_PROFILE_LOADED`** 📥
- The grant profile was fetched
- Use case: Display user profile data

---

### 🌐 Connection and Network Events

**`CONNECTION_STATUS_CHANGED`** 🔌
- The connection status changed
- Use case: Show online/offline indicators

**`NETWORK_ERROR`** 📡
- A network request failed
- Use case: Show network error messages, retry logic

---

### 💾 Storage Events

**`STORAGE_CLEARED`** 🗑️
- Authentication storage was cleared
- Use case: Track storage operations

**`STORAGE_ERROR`** ⚠️
- A storage operation failed
- Use case: Handle storage issues, fallback to memory

---

## Common Patterns

### Pattern 1: Basic Authentication

```typescript
const unsubscribe = nylas.onConnectStateChange((event, session) => {
  if (event === 'CONNECT_SUCCESS' && session) {
    // User successfully authenticated
    setUser(session.grantInfo);
  } else if (event === 'CONNECT_ERROR') {
    // Authentication failed
    setError('Failed to connect');
  }
});
```

### Pattern 2: Session Persistence

```typescript
const unsubscribe = nylas.onConnectStateChange((event, session) => {
  if (event === 'SESSION_RESTORED' && session) {
    // Restore user state on page load
    setUser(session.grantInfo);
  } else if (event === 'SESSION_EXPIRED') {
    // Session expired, need re-auth
    setUser(null);
    showReauthPrompt();
  }
});
```

### Pattern 3: Loading States

```typescript
const unsubscribe = nylas.onConnectStateChange((event, session) => {
  if (event === 'CONNECT_STARTED' || event === 'CONNECT_POPUP_OPENED') {
    setLoading(true);
  } else if (event === 'CONNECT_SUCCESS' || event === 'CONNECT_ERROR') {
    setLoading(false);
  }
});
```

### Pattern 4: Comprehensive Handler

```typescript
const unsubscribe = nylas.onConnectStateChange((event, session) => {
  console.log('Event:', event, session);

  switch (event) {
    case 'CONNECT_SUCCESS':
      setGrant(session);
      setLoading(false);
      break;
      
    case 'CONNECT_ERROR':
      setError('Connection failed');
      setLoading(false);
      break;
      
    case 'CONNECT_CANCELLED':
      setError('Connection cancelled');
      setLoading(false);
      break;
      
    case 'SESSION_RESTORED':
      setGrant(session);
      break;
      
    case 'SESSION_EXPIRED':
      setGrant(null);
      showReauthPrompt();
      break;
      
    case 'SIGNED_OUT':
      setGrant(null);
      break;
      
    default:
      console.log('Unhandled event:', event);
  }
});
```

---

## Best Practices

1. **Always unsubscribe**: Call the returned unsubscribe function when component unmounts
2. **Check session exists**: Always verify `session` is not null before accessing properties
3. **Log events**: Use `console.log` during development to understand event flow
4. **Handle errors gracefully**: Provide user-friendly error messages
5. **Update loading states**: Use events to show/hide loading indicators

---

## Learn More

- [Nylas Events Documentation](https://developer.nylas.com/docs/v3/connect/events/)
- [Nylas Connect SDK](https://www.npmjs.com/package/@nylas/connect)
- [Example Implementation](./src/App.tsx)

---

Built with ❤️ using Nylas Connect

