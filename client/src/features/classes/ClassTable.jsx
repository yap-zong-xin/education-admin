import ErrorState from '../../ui/ErrorState'
import Spinner from '../../ui/Spinner'
import Table from '../../ui/Table'
import TableRow from '../../ui/TableRow'

const columns = [
    { label: '#', width: 'w-[10%]' },
    { label: 'Class Level', width: 'w-[20%]' },
    { label: 'Class Name', width: 'w-[20%]' },
    { label: 'Form Teacher', width: 'w-[50%]' },
]

function ClassTable({
    classes,
    isPending,
    isError,
    isFetching,
    error,
    refetch,
}) {
    return (
        <Table
            columns={columns}
            fallback={
                isPending ? (
                    <div className="py-12">
                        <Spinner />
                    </div>
                ) : isError && !classes ? (
                    <ErrorState
                        title="Unable to load classes"
                        message={error.message}
                        onRetry={() => refetch()}
                        isRetrying={isFetching}
                    />
                ) : null
            }
        >
            {classes?.map((classData, index) => (
                <TableRow
                    key={index}
                    values={[
                        index + 1,
                        classData.level,
                        classData.name,
                        classData.formTeacher.name,
                    ]}
                />
            ))}
        </Table>
    )
}

export default ClassTable
