export class UnauthorizedError extends Error {
  constructor(message = 'Session expired or unauthorized.') {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

export interface ApiJsonBase {
  success?: boolean;
  code?: string;
  message?: string;
  error?: string;
  csrfToken?: string;
}

export async function fetchApiJson<T extends ApiJsonBase>(
  url: string,
  options: RequestInit = {},
  onCsrfToken?: (token: string) => void
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, options);
  } catch (err) {
    const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
    throw new Error(
      `Unable to reach the API server${detail}. Verify that Vite proxy and https://teeszone.in are reachable.`
    );
  }

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const rawText = await response.text();
  const trimmed = rawText.trim();

  const looksLikeHtml =
    contentType.includes('text/html') ||
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<html') ||
    trimmed.startsWith('<br') ||
    trimmed.startsWith('<b>');

  if (looksLikeHtml) {
    if (response.status === 401) {
      throw new UnauthorizedError();
    }
    if (response.status === 404) {
      throw new Error(
        'PHP API endpoint not found (HTTP 404). Ensure public/api/ is uploaded to cPanel public_html/api/.'
      );
    }
    if (response.status >= 502 && response.status <= 504) {
      throw new Error(
        `Backend proxy error (HTTP ${response.status}). The live server at https://teeszone.in could not complete the request.`
      );
    }
    if (response.ok && trimmed.toLowerCase().includes('<div id="root">')) {
      throw new Error(
        'API request returned the React app HTML instead of PHP JSON. Ensure public_html/api/ and the updated .htaccess are deployed on cPanel.'
      );
    }
    throw new Error(
      `Server returned an HTML/PHP error response (HTTP ${response.status}) instead of JSON.`
    );
  }

  if (trimmed === '') {
    if (response.status === 401) {
      throw new UnauthorizedError();
    }
    throw new Error(`Empty response received from API (HTTP ${response.status}).`);
  }

  let data: T;
  try {
    data = JSON.parse(trimmed) as T;
  } catch {
    throw new Error(`Invalid JSON response received from PHP API (HTTP ${response.status}).`);
  }

  if (data.csrfToken && onCsrfToken) {
    onCsrfToken(data.csrfToken);
  }

  if (response.status === 401) {
    throw new UnauthorizedError(data.message || 'Authentication required.');
  }

  if (response.status === 503 || data.code === 'DB_CONNECTION_ERROR') {
    throw new Error(
      data.message || 'Database connection error on server. Please verify cPanel MySQL configuration.'
    );
  }

  if (!response.ok || data.success === false) {
    throw new Error(
      data.message || data.error || `Request failed with HTTP status ${response.status}.`
    );
  }

  return data;
}
