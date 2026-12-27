import useSWR from 'swr'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/authStore'

interface UserProfile {
    userEmail: string
    name: string
}

export function useUser() {
    const userEmail = useAuthStore((state) => state.userEmail)
    // 다른 계정으로 다시 로그인했을 때 이전 계정의 정보가 보이지 않게 이메일을 키에 넣는다
    const { data, error, isLoading } = useSWR(
        userEmail ? ['/users/me', userEmail] : null,
        ([path]) => api.get<UserProfile>(path),
    )

    return {
        user: data,
        isLoading,
        isError: !!error,
    }
}
