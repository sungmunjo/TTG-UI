// 빈 문자열이면 '/v1' 이 되어 같은 도메인으로 호출한다 (배포 환경: nginx 가 API로 넘겨준다).
const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL ?? ''}/v1`;

const ACCESS_TOKEN = 'accessToken';
const REFRESH_TOKEN = 'refreshToken';
const EXPIRED_MESSAGE = '로그인이 만료되었습니다. 다시 로그인해 주세요.';

interface Tokens {
  accessToken: string;
  refreshToken: string;
}

function getItem(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(key);
}

export function setTokens({ accessToken, refreshToken }: Tokens): void {
  localStorage.setItem(ACCESS_TOKEN, accessToken);
  localStorage.setItem(REFRESH_TOKEN, refreshToken);
}

export function clearTokens(): void {
  localStorage.removeItem(ACCESS_TOKEN);
  localStorage.removeItem(REFRESH_TOKEN);
}

// 갱신으로도 로그인을 이어갈 수 없을 때 로그인 정보를 지우고 로그인 화면으로 보낸다.
function expireLogin(): never {
  clearTokens();
  localStorage.removeItem('auth-storage'); // authStore 가 저장한 로그인 상태
  window.location.assign('/login?expired=1');
  throw new Error(EXPIRED_MESSAGE);
}

// rejectedToken: 방금 401 을 받은 access token
async function refreshTokens(rejectedToken: string | null): Promise<void> {
  // 기다리는 동안 다른 탭이나 앞선 요청이 이미 갱신했으면 그 토큰을 쓴다
  const current = getItem(ACCESS_TOKEN);
  if (current && current !== rejectedToken) return;

  const refreshToken = getItem(REFRESH_TOKEN);
  if (!refreshToken) expireLogin();

  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (res.status === 401) expireLogin();
  // 서버 장애 같은 일시적인 실패로는 로그아웃시키지 않는다
  if (!res.ok) throw new Error('로그인을 연장하지 못했습니다. 잠시 후 다시 시도해 주세요.');

  const tokens: Tokens = await res.json();
  // 갱신하는 사이에 로그아웃했으면 토큰을 되살리지 않는다
  if (getItem(REFRESH_TOKEN) === refreshToken) setTokens(tokens);
}

let refreshing: Promise<void> | null = null;

// refresh token 은 한 번 쓰면 바뀌므로 동시에 여러 번 갱신하면 안 된다.
// 같은 탭의 요청들은 refreshing 하나를 같이 기다리고, 탭끼리는 Web Locks 로 차례를 지킨다.
function refreshOnce(rejectedToken: string | null): Promise<void> {
  refreshing ??= (async () => {
    // Web Locks 는 HTTPS 와 localhost 에서만 쓸 수 있다
    if (navigator.locks) {
      await navigator.locks.request('token-refresh', () => refreshTokens(rejectedToken));
    } else {
      await refreshTokens(rejectedToken);
    }
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  customHeaders?: HeadersInit,
): Promise<T> {
  const isForm = body instanceof FormData;
  const send = (token: string | null) =>
    fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        // FormData 의 Content-Type 은 브라우저가 boundary 와 함께 직접 넣어야 한다
        ...(isForm ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...customHeaders,
      },
      body: isForm ? body : JSON.stringify(body),
    });

  const token = getItem(ACCESS_TOKEN);
  let res = await send(token);

  // /auth 의 401 은 비밀번호 오류 같은 로그인 실패이므로 서버 메시지를 그대로 보여준다
  if (res.status === 401 && !path.startsWith('/auth/')) {
    await refreshOnce(token);
    res = await send(getItem(ACCESS_TOKEN)); // 재전송은 한 번만 한다
    if (res.status === 401) expireLogin();
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string, customHeaders?: HeadersInit) =>
    request<T>('GET', path, undefined, customHeaders),

  post: <T>(path: string, body?: unknown, customHeaders?: HeadersInit) =>
    request<T>('POST', path, body, customHeaders),

  // 파일 업로드용
  postForm: <T>(path: string, form: FormData) => request<T>('POST', path, form),

  put: <T>(path: string, body?: unknown, customHeaders?: HeadersInit) =>
    request<T>('PUT', path, body, customHeaders),

  patch: <T>(path: string, body?: unknown, customHeaders?: HeadersInit) =>
    request<T>('PATCH', path, body, customHeaders),

  delete: <T>(path: string, customHeaders?: HeadersInit) =>
    request<T>('DELETE', path, undefined, customHeaders),
};
