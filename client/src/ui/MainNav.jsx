import { NavLink } from 'react-router-dom'

function MainNav() {
    const navLinkStyles = ({ isActive }) =>
        `flex-1 border-b-4 px-4 py-4 text-center transition-all duration-200
        hover:bg-gray-100 active:scale-95 active:bg-gray-200
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-primary sm:flex-none sm:py-8 ${
            isActive ? 'border-primary' : 'border-transparent'
        }`

    return (
        <nav className="flex w-full gap-2 text-sm font-semibold sm:w-auto">
            <NavLink to="/classes" className={navLinkStyles}>
                Classes
            </NavLink>

            <NavLink to="/teachers" className={navLinkStyles}>
                Teachers
            </NavLink>
        </nav>
    )
}

export default MainNav
