'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header/Header';
import { BubbleScene } from '@/components/brand/BubbleScene';
import LoginModalButton from '@/components/LoginModal/LoginModalWrapper';
import { CalendarDays, FileText, Video } from 'lucide-react';

const steps = [
    { title: '가입하기', description: '이름과 이메일만 있으면 됩니다.' },
    { title: '그룹 만들기', description: '이름과 설명을 적고 대표 사진을 올리세요.' },
    { title: '한곳에서 보기', description: '내가 속한 그룹을 대시보드에서 확인하세요.' },
];

const upcoming = [
    { icon: Video, title: '화상회의', description: '그룹 멤버와 바로 얼굴을 보며 이야기합니다.' },
    { icon: CalendarDays, title: '회의 예약', description: '그룹별로 회의 일정을 잡고 확인합니다.' },
    { icon: FileText, title: '회의록', description: '나눈 이야기를 기록하고 다시 찾아봅니다.' },
];

export default function MainPage() {
    const router = useRouter();
    const userEmail = useAuthStore((state) => state.userEmail);

    useEffect(() => {
        if (userEmail) {
            router.replace('/dashboard');
        }
    }, [userEmail, router]);

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main>
                <section className="overflow-hidden bg-primary text-primary-foreground">
                    <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
                        <div>
                            <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl sm:leading-tight">
                                같이 이야기할 사람들을 한곳에 모으세요
                            </h1>
                            <p className="mt-5 max-w-md text-lg text-white/90">
                                팀, 스터디, 동호회까지. TalkTogether에서 그룹을 만들고 함께할 공간을 준비하세요.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Button asChild size="lg" className="bg-sun text-foreground hover:bg-[#ffd76b]">
                                    <Link href="/register">무료로 시작하기</Link>
                                </Button>
                                <LoginModalButton className="border-white/60 bg-transparent text-white hover:bg-white hover:text-primary" />
                            </div>
                        </div>
                        <BubbleScene className="mx-auto w-full max-w-lg" />
                    </div>
                </section>

                <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
                    <h2 className="text-3xl font-extrabold tracking-tight">세 단계면 그룹이 생깁니다</h2>
                    <ol className="mt-10 grid gap-8 md:grid-cols-3">
                        {steps.map((step, i) => (
                            <li key={step.title} className="flex gap-4 md:block">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sun text-lg font-extrabold">
                                    {i + 1}
                                </span>
                                <div className="md:mt-5">
                                    <h3 className="text-xl font-bold">{step.title}</h3>
                                    <p className="mt-1.5 text-muted-foreground">{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="bg-muted">
                    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[2fr_3fr] md:py-24">
                        <div>
                            <h2 className="text-3xl font-extrabold tracking-tight">곧 만날 수 있어요</h2>
                            <p className="mt-3 text-muted-foreground">그룹에서 바로 회의하고 기록하는 기능을 준비하고 있습니다.</p>
                        </div>
                        <ul className="divide-y border-y">
                            {upcoming.map(({ icon: Icon, title, description }) => (
                                <li key={title} className="flex items-start gap-4 py-5">
                                    <Icon className="mt-0.5 size-6 shrink-0 text-primary" />
                                    <div>
                                        <h3 className="font-bold">{title}</h3>
                                        <p className="mt-1 text-muted-foreground">{description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="bg-sun">
                    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-14 sm:px-6">
                        <h2 className="text-3xl font-extrabold tracking-tight">첫 그룹을 만들어 볼까요?</h2>
                        <Button asChild size="lg">
                            <Link href="/register">무료로 시작하기</Link>
                        </Button>
                    </div>
                </section>
            </main>
            <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground sm:px-6">TalkTogether</footer>
        </div>
    );
}
