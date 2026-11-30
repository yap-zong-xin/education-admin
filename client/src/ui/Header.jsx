import { Link } from 'react-router-dom'

import Logo from './Logo'
import MainNav from './MainNav'

function Header() {
    return (
        <header className="flex flex-col items-center gap-0 bg-white px-4 text-primary shadow-md sm:flex-row sm:gap-8 sm:px-6 lg:gap-18 lg:px-12">
            <Link to="/" className="py-4 sm:py-0">
                <Logo />
            </Link>

            <MainNav />
        </header>
    )
}

export default Header
