// utils/fetchClient.ts
export const fetchClient = async (url: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('token');

  // Clone the options to avoid mutating the original
  const fetchOptions = { ...options };

  // Handle headers properly - they can be a Headers object or a plain object
  const headers = new Headers(options.headers || {});
  
  // Set content type if not already set
  if (!headers.get('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  // Add authorization header if token exists
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  // Assign the headers back to fetchOptions
  fetchOptions.headers = headers;

  try {
    const response = await fetch(url, fetchOptions);

    // If the response is 401, redirect to login
    if (response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/auth/login';
      return response; // Return the response even though it's an error
    }

    return response;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};