'use client'

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { login } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

// 로그인 페이지와 메인 화면의 로그인 창이 같이 쓴다. notice: 폼 위에 보여줄 안내
export function LoginForm({ notice }: { notice?: string }) {
    const router = useRouter();
    const setUser = useAuthStore((state) => state.setUser);
    const id = useId();
    const [userEmail, setUserEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            await login({ userEmail, password });
            setUser(userEmail);
            router.push('/dashboard');
        } catch (err) {
            setError((err as Error).message);
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {notice && !error && (
                <p role="status" className="rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">{notice}</p>
            )}

            <div className="space-y-2">
                <Label htmlFor={`${id}-email`}>이메일</Label>
                <Input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor={`${id}-password`}>비밀번호</Label>
                <Input
                    id={`${id}-password`}
                    type="password"
                    autoComplete="current-password"
                    placeholder="비밀번호를 입력하세요"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? '로그인 중...' : '로그인'}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
                아직 계정이 없으신가요?{' '}
                <Link href="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
                    회원가입
                </Link>
            </p>
        </form>
    );
}
