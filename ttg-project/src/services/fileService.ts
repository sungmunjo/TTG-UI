import { api } from '@/lib/api';

export const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp';
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

// 올릴 수 없는 파일이면 안내 문구를, 괜찮으면 null 을 돌려준다 (최종 검사는 서버가 한다)
export function validateImage(file: File): string | null {
  if (!IMAGE_ACCEPT.split(',').includes(file.type)) return 'JPG, PNG, WebP 이미지만 올릴 수 있습니다.';
  if (file.size > MAX_IMAGE_SIZE) return '이미지는 5MB 이하만 올릴 수 있습니다.';
  return null;
}

// 저장된 위치(path)를 돌려준다. 그룹 생성 등 다른 API 에 이 값을 넘긴다.
export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append('file', file);
  const { path } = await api.postForm<{ path: string }>('/files/images', form);
  return path;
}
