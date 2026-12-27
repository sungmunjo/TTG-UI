'use client'

import { useEffect, useState } from 'react';
import { AuthShell } from '@/components/auth/AuthShell';
import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
    const [notice, setNotice] = useState('');

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.has('expired')) setNotice('로그인이 만료되었습니다. 다시 로그인해 주세요.');
        else if (params.has('registered')) setNotice('가입이 완료되었습니다. 로그인해 주세요.');
    }, []);

    return (
        <AuthShell title="로그인" description="다시 만나서 반가워요.">
            <LoginForm notice={notice} />
        </AuthShell>
    );
}
