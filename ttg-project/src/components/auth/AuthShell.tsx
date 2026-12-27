import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { BubbleScene } from '@/components/brand/BubbleScene';

// 로그인·회원가입 화면의 공통 틀. 넓은 화면에서는 왼쪽에 그림을 보여준다.
export function AuthShell({ title, description, children }: {
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <div className="grid min-h-screen lg:grid-cols-2">
            <div className="hidden items-center justify-center bg-primary p-12 lg:flex">
                <BubbleScene className="w-full max-w-lg" />
            </div>
            <div className="flex flex-col px-4 py-6 sm:px-8">
                <Link href="/" aria-label="TalkTogether 홈" className="self-start">
                    <Logo />
                </Link>
                <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
                    <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
                    <p className="mt-2 mb-8 text-muted-foreground">{description}</p>
                    {children}
                </main>
            </div>
        </div>
    );
}
