'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/AuthShell'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { register } from '@/services/authService'

export default function RegisterPage() {
    const router = useRouter()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (password !== confirm) {
            setError('비밀번호가 일치하지 않습니다.')
            return
        }

        setIsLoading(true)
        setError('')
        try {
            await register({ name, userEmail: email, password })
            router.push('/login?registered=1')
        } catch (err) {
            setError((err as Error).message)
            setIsLoading(false)
        }
    }

    return (
        <AuthShell title="회원가입" description="가입하고 첫 그룹을 만들어 보세요.">
            <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                    <Label htmlFor="name">이름</Label>
                    <Input
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder="이름을 입력하세요"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">이메일</Label>
                    <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">비밀번호</Label>
                    <Input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="비밀번호를 입력하세요"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="confirm-password">비밀번호 확인</Label>
                    <Input
                        id="confirm-password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="비밀번호를 다시 입력하세요"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        required
                    />
                </div>

                {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

                <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? '가입 중...' : '회원가입'}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    이미 계정이 있으신가요?{' '}
                    <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
                        로그인
                    </Link>
                </p>
            </form>
        </AuthShell>
    )
}
