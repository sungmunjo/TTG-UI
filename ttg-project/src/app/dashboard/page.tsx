'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useAuthHydration } from '@/hooks/useAuthHydration';
import { useUser } from '@/hooks/useUser';
import { useMyGroups } from '@/hooks/useMyGroups';
import { Header } from '@/components/header/Header';
import { GroupCard } from '@/components/group/GroupCard';
import { Button } from '@/components/ui/button';
import { CalendarDays, Plus, UserPlus, Video } from 'lucide-react';

// API 가 아직 없는 기능. 만들어지면 버튼으로 바꾼다
const upcoming = [
    { icon: Video, title: '회의 시작' },
    { icon: CalendarDays, title: '회의 예약' },
    { icon: UserPlus, title: '그룹 참여' },
];

export default function DashboardPage() {
    const router = useRouter();
    const userEmail = useAuthStore((state) => state.userEmail);
    const hasHydrated = useAuthHydration();
    const { user } = useUser();
    const { groups, error, isLoading, reload } = useMyGroups();

    useEffect(() => {
        if (hasHydrated && !userEmail) {
            router.replace('/');
        }
    }, [hasHydrated, userEmail, router]);

    if (!hasHydrated || !userEmail) return null;

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <div className="bg-primary text-primary-foreground">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-10 sm:px-6">
                    <h1 className="text-3xl font-extrabold tracking-tight">
                        안녕하세요, {user?.name ?? userEmail} 님
                    </h1>
                    <Button asChild size="lg" className="bg-sun text-foreground hover:bg-[#ffd76b]">
                        <Link href="/dashboard/groups/create"><Plus /> 그룹 만들기</Link>
                    </Button>
                </div>
            </div>

            <main className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6">
                <section>
                    <h2 className="mb-5 text-xl font-bold">
                        내 그룹{groups && groups.length > 0 && <span className="ml-2 text-primary">{groups.length}</span>}
                    </h2>

                    {isLoading && (
                        <div role="status" aria-label="그룹을 불러오는 중" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {[0, 1, 2].map((i) => (
                                <div key={i} className="h-72 rounded-xl bg-muted motion-safe:animate-pulse" />
                            ))}
                        </div>
                    )}

                    {error && !groups && !isLoading && (
                        <div role="alert" className="rounded-xl bg-muted px-6 py-12 text-center">
                            <p className="font-bold">그룹을 불러오지 못했습니다.</p>
                            <p className="mt-1 mb-5 text-sm text-muted-foreground">{error.message}</p>
                            <Button variant="outline" onClick={reload}>다시 불러오기</Button>
                        </div>
                    )}

                    {groups?.length === 0 && (
                        <div className="rounded-xl bg-muted px-6 py-14 text-center">
                            <p className="text-lg font-bold">아직 그룹이 없어요</p>
                            <p className="mt-1 mb-6 text-muted-foreground">첫 그룹을 만들면 여기에 보입니다.</p>
                            <Button asChild><Link href="/dashboard/groups/create">그룹 만들기</Link></Button>
                        </div>
                    )}

                    {groups && groups.length > 0 && (
                        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {groups.map((group) => <GroupCard key={group.groupId} group={group} />)}
                        </ul>
                    )}
                </section>

                <section>
                    <h2 className="mb-5 text-xl font-bold">준비 중인 기능</h2>
                    <ul className="grid gap-3 sm:grid-cols-3">
                        {upcoming.map(({ icon: Icon, title }) => (
                            <li key={title} className="flex items-center gap-3 rounded-xl bg-muted px-5 py-4 text-muted-foreground">
                                <Icon className="size-5" /> {title}
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
        </div>
    );
}
