import { useQuery } from '@tanstack/react-query'
import { getClasses } from '../../services/apiClasses'

export function useClasses() {
    const {
        isPending,
        isError,
        isFetching,
        data: classes,
        error,
        refetch,
    } = useQuery({
        queryKey: ['classes'],
        queryFn: getClasses,
    })

    return { isPending, isError, isFetching, classes, error, refetch }
}
