import { useNavigate } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import Button from '../ui/Button'

function NotFound() {
    const navigate = useNavigate()

    return (
        <div className="flex min-h-120 flex-col items-center justify-center gap-4 text-center">
            <p className="text-7xl font-extrabold text-primary">404</p>

            <h1 className="text-2xl font-bold">Page not found</h1>

            <p className="text-gray-500">
                The page you are looking for does not exist.
            </p>

            <Button
                onClick={() => navigate('/', { replace: true })}
                className="mt-2 bg-primary text-white hover:bg-primary-hover"
            >
                <ArrowLeftIcon className="size-5" />
                Go to homepage
            </Button>
        </div>
    )
}

export default NotFound
