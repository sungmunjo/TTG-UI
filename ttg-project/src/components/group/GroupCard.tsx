'use client'

import { useState } from 'react';
import { Users } from 'lucide-react';
import type { MyGroup } from '@/services/groupService';

const ROLE_LABEL = { OWNER: '그룹장', ADMIN: '관리자', MEMBER: '멤버' } as const;
const COVER_COLORS = ['bg-sun', 'bg-coral', 'bg-sky'];

export function GroupCard({ group }: { group: MyGroup }) {
    // 임시 주소가 만료되는 등 이미지를 못 불러오면 첫 글자로 대신한다
    const [failedUrl, setFailedUrl] = useState<string | null>(null);
    const showImage = group.groupImageUrl && group.groupImageUrl !== failedUrl;

    return (
        <li className="overflow-hidden rounded-xl border bg-card">
            <div className={`flex h-36 items-center justify-center ${COVER_COLORS[group.groupId % COVER_COLORS.length]}`}>
                {showImage ? (
                    // S3 임시 주소라 next/image 최적화 대상이 아니다
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={group.groupImageUrl!}
                        alt=""
                        className="h-full w-full object-cover"
                        onError={() => setFailedUrl(group.groupImageUrl)}
                    />
                ) : (
                    <span aria-hidden="true" className="text-5xl font-extrabold">{[...group.groupName][0]}</span>
                )}
            </div>
            <div className="p-5">
                <h3 className="truncate text-lg font-bold" title={group.groupName}>{group.groupName}</h3>
                <p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted-foreground">
                    {group.groupDescription || '설명이 없습니다.'}
                </p>
                <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Users className="size-4" /> {group.memberCount}명
                    </span>
                    <span className="rounded-full bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                        {ROLE_LABEL[group.role]}
                    </span>
                </div>
            </div>
        </li>
    );
}
