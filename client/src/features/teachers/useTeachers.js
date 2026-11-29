import { useQuery } from '@tanstack/react-query'
import { getTeachers } from '../../services/apiTeachers'

export function useTeachers() {
    const {
        isPending,
        isError,
        isFetching,
        data: teachers,
        error,
        refetch,
    } = useQuery({
        queryKey: ['teachers'],
        queryFn: getTeachers,
    })

    return {
        isPending,
        isError,
        isFetching,
        teachers,
        error,
        refetch,
    }
}
