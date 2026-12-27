import { api } from '@/lib/api';

export interface GroupCreateRequest {
  groupName: string;
  groupDescription: string;
  groupImagePath?: string;
}

export interface GroupJoinRequest {
  groupId: number;
}

export async function createGroup(data: GroupCreateRequest): Promise<void> {
  return api.post('/group/create', data);
}

export async function joinGroup(data: GroupJoinRequest): Promise<void> {
  return api.post('/group/join', data);
}

export interface MyGroup {
  groupId: number;
  groupName: string;
  groupDescription: string | null;
  groupImageUrl: string | null; // 1시간 동안만 열리는 임시 주소
  role: 'OWNER' | 'ADMIN' | 'MEMBER';
  memberCount: number;
  joinedAt: string;
}

export async function getMyGroups(): Promise<MyGroup[]> {
  return api.get('/group/my');
}
