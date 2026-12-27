'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import LoginModal from '@/components/LoginModal/LoginModalComponents/LoginModal'

export default function LoginModalButton({ className }: { className?: string }) {
    const [open, setOpen] = useState(false)

    return (
        <>
            <Button variant="outline" size="lg" className={className} onClick={() => setOpen(true)}>
                로그인
            </Button>
            <LoginModal open={open} onOpenChange={setOpen} />
        </>
    )
}
