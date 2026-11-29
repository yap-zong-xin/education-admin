import { ExclamationCircleIcon } from '@heroicons/react/24/outline'
import Button from './Button'
import Spinner from './Spinner'

function ErrorState({ title, message, onRetry, isRetrying = false }) {
    return (
        <div className="flex flex-col items-center gap-4 p-12 text-center">
            <ExclamationCircleIcon className="size-12 text-red-600" />

            <h2 className="text-lg font-semibold">{title}</h2>

            <p className="text-sm text-gray-500">{message}</p>

            <Button
                onClick={onRetry}
                disabled={isRetrying}
                className="bg-primary text-white enabled:hover:bg-primary-hover"
            >
                {isRetrying && <Spinner size="sm" className="text-white" />}
                {isRetrying ? 'Retrying...' : 'Retry'}
            </Button>
        </div>
    )
}

export default ErrorState
