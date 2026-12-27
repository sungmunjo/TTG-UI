import useSWR from 'swr'
import { getMyGroups } from '@/services/groupService'
import { useAuthStore } from '@/store/authStore'

export function useMyGroups() {
    const userEmail = useAuthStore((state) => state.userEmail)
    // 다른 계정으로 다시 로그인했을 때 이전 계정의 그룹이 보이지 않게 이메일을 키에 넣는다
    const { data, error, isLoading, mutate } = useSWR(
        userEmail ? ['/group/my', userEmail] : null,
        getMyGroups,
        // 받을 때마다 이미지 임시 주소가 바뀌므로 창을 오갈 때 너무 자주 새로 받지 않는다
        { focusThrottleInterval: 60_000 },
    )

    return { groups: data, error: error as Error | undefined, isLoading, reload: () => mutate() }
}
