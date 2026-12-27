'use client'

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Logo } from '@/components/brand/Logo';
import { LayoutGrid, LogOut, User } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export function Header() {
    const router = useRouter();
    const userEmail = useAuthStore((state) => state.userEmail);
    const logout = useAuthStore((state) => state.logout);

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    return (
        <header className="sticky top-0 z-40 border-b bg-background">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
                <Link href={userEmail ? '/dashboard' : '/'} aria-label="TalkTogether 홈">
                    <Logo />
                </Link>

                {userEmail ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            aria-label="내 계정 메뉴"
                            className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground outline-none transition-colors hover:bg-sky focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <User className="size-5" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="min-w-52">
                            <p className="px-2 py-1.5 text-sm text-muted-foreground">{userEmail}</p>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href="/dashboard"><LayoutGrid /> 대시보드</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={handleLogout}>
                                <LogOut /> 로그아웃
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <div className="flex items-center gap-1 sm:gap-2">
                        <Button asChild variant="ghost" className="px-3">
                            <Link href="/login">로그인</Link>
                        </Button>
                        <Button asChild className="px-3 sm:px-4">
                            <Link href="/register">회원가입</Link>
                        </Button>
                    </div>
                )}
            </div>
        </header>
    );
}
