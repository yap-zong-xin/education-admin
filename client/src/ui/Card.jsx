function Card({ children, className = '' }) {
    return (
        <div
            className={`rounded-lg bg-white p-4 shadow-md md:p-8 ${className}`}
        >
            {children}
        </div>
    )
}

export default Card
