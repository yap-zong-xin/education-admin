import Table from '../../ui/Table'
import TableRow from '../../ui/TableRow'
import ErrorState from '../../ui/ErrorState'
import Spinner from '../../ui/Spinner'

const columns = [
    { label: '#', width: 'w-[10%]' },
    { label: 'Name', width: 'w-[20%]' },
    { label: 'Subject', width: 'w-[25%]' },
    { label: 'Email', width: 'w-[25%]' },
    { label: 'Work Contact', width: 'w-[20%]' },
]

function TeacherTable({
    teachers,
    isPending,
    isError,
    isFetching,
    error,
    refetch,
}) {
    return (
        <Table columns={columns}>
            {isPending ? (
                <tr>
                    <td colSpan={columns.length} className="py-12">
                        <Spinner />
                    </td>
                </tr>
            ) : isError && !teachers ? (
                <tr>
                    <td colSpan={columns.length}>
                        <ErrorState
                            title="Unable to load teachers"
                            message={error.message}
                            onRetry={() => refetch()}
                            isRetrying={isFetching}
                        />
                    </td>
                </tr>
            ) : (
                teachers.map((teacher, index) => (
                    <TableRow
                        key={teacher.email}
                        values={[
                            index + 1,
                            teacher.name,
                            teacher.subject,
                            teacher.email,
                            teacher.contactNumber.replace(
                                /^(\d{4})(\d{4})$/,
                                '$1 $2'
                            ),
                        ]}
                    />
                ))
            )}
        </Table>
    )
}

export default TeacherTable
