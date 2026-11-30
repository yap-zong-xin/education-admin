import { Link } from 'react-router-dom'
import Button from '../../ui/Button'
import Select from '../../ui/Select'
import Spinner from '../../ui/Spinner'

function FormTeacherSelect({
    teachers,
    isPending,
    isError,
    isFetching,
    error,
    refetch,
    control,
    fieldError,
    disabled,
}) {
    if (isPending)
        return (
            <div className="flex w-full flex-col gap-2 md:w-2/5">
                <p className="text-sm font-semibold">Form Teacher</p>

                <div className="flex items-center gap-3 rounded-md border border-gray-300 px-4 py-3">
                    <Spinner size="sm" />
                    <p className="text-sm text-gray-500">Loading teachers...</p>
                </div>
            </div>
        )

    if (isError && !teachers)
        return (
            <div className="flex w-full flex-col gap-2 md:w-2/5">
                <p className="text-sm font-semibold">Form Teacher</p>

                <div className="flex flex-col items-start gap-3 rounded-md border border-red-300 p-4">
                    <p className="text-sm font-semibold text-red-600">
                        Unable to load teachers.
                    </p>

                    <p className="text-sm text-gray-500">{error.message}</p>

                    <Button
                        onClick={() => refetch()}
                        disabled={isFetching}
                        className="bg-primary text-sm text-white enabled:hover:bg-primary-hover"
                    >
                        {isFetching && (
                            <Spinner size="sm" className="text-white" />
                        )}
                        {isFetching ? 'Retrying...' : 'Retry'}
                    </Button>
                </div>
            </div>
        )

    return (
        <Select
            id="teacherEmail"
            name="teacherEmail"
            label="Form Teacher"
            placeholder="Assign a form teacher"
            options={teachers.map((teacher) => ({
                label: teacher.name,
                value: teacher.email,
            }))}
            error={fieldError}
            control={control}
            disabled={disabled}
            emptyAction={
                <Link
                    to="/teachers/add"
                    className="text-[#75489F] hover:underline"
                    onMouseDown={(e) => e.preventDefault()}
                >
                    Add a teacher
                </Link>
            }
            rules={{
                required: 'Please select a form teacher.',
                validate: (value) =>
                    teachers.some((teacher) => teacher.email === value) ||
                    'Invalid form teacher.',
            }}
            emptyMessage="No existing teachers."
        />
    )
}

export default FormTeacherSelect
