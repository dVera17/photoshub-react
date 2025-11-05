import { Link, useNavigate } from "react-router"
import { UserCircleIcon, Squares2X2Icon } from '@heroicons/react/24/outline'
import { useAuth } from "../hooks/useAuth"

const Header = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            await logout()
            navigate('/')
        } catch (error) {
            console.error('Error al cerrar sesión:', error)
        }
    }

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
            <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6 lg:px-8">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <Squares2X2Icon className="w-8 h-8 text-gray-900 group-hover:rotate-90 transition-transform duration-300" />
                    <span className="text-2xl font-bold">
                        <span className="text-gray-900">Photos</span>
                        <span className="text-gray-500">Hub</span>
                    </span>
                </Link>

                {/* Navigation Links (solo si está autenticado) */}
                {user && (
                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            to="/dashboard"
                            className="text-gray-900 font-medium hover:text-gray-600 transition-colors"
                        >
                            Explore
                        </Link>
                        <Link
                            to="/favorites"
                            className="text-gray-600 font-medium hover:text-gray-900 transition-colors"
                        >
                            Favorites
                        </Link>
                    </div>
                )}

                {/* User Menu */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-3">
                            <span className="hidden md:block text-sm text-gray-600">
                                {user.email}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-xl transition-all"
                            >
                                <UserCircleIcon className="w-6 h-6 text-gray-700" />
                                <span className="text-sm font-medium text-gray-700">Log out</span>
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="text-sm font-semibold text-white px-6 py-2 bg-gray-900 rounded-full hover:bg-gray-800 transition-colors"
                        >
                            Log in →
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    )
}

export default Header;