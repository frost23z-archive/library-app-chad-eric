import { useState } from "react"
import type { IconType } from "react-icons"
import {
	FaBars,
	FaBookOpen,
	FaCog,
	FaComments,
	FaHome,
	FaSearch,
	FaSignOutAlt,
	FaTimes,
	FaUser,
	FaUserPlus
} from "react-icons/fa"
import { LuLibrary } from "react-icons/lu"
import { NavLink } from "react-router"
import { useAuth } from "../../services/auth/AuthContext"

interface NavLinkItem {
	to: string
	icon: IconType
	label: string
	authRequired?: boolean
}

export default function NavBar() {
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
	const { isAuthenticated, logout, user, isAdmin } = useAuth()

	const navLinks: NavLinkItem[] = [
		{ to: "/", icon: FaHome, label: "Home" },
		{ to: "/search", icon: FaSearch, label: "Search Books" },
		{ to: "/shelf", icon: FaBookOpen, label: "My Shelf", authRequired: true },
		{ to: "/messages", icon: FaComments, label: "Library Services", authRequired: true },
		...(isAdmin()
			? [{ to: "/admin", icon: FaCog, label: "Admin Panel", authRequired: true }]
			: [])
	]

	const visibleNavLinks = navLinks.filter(link => !link.authRequired || isAuthenticated)

	const handleLogout = () => {
		logout()
		setIsMenuOpen(false)
	}

	return (
		<nav className="bg-gray-900 sticky top-0 z-50 shadow-lg">
			<div className="container mx-auto px-4">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<NavLink
						to="/"
						className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
					>
						<LuLibrary className="text-white text-2xl" />
						<span className="text-white text-xl sm:text-2xl font-bold">
							Library App
						</span>
					</NavLink>

					{/* Mobile menu button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className="md:hidden text-gray-300 hover:text-white focus:outline-none focus:text-white transition-colors"
						aria-expanded={isMenuOpen}
						aria-label="Toggle navigation"
					>
						{isMenuOpen ? (
							<FaTimes className="w-6 h-6" />
						) : (
							<FaBars className="w-6 h-6" />
						)}
					</button>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-8">
						{visibleNavLinks.map(({ to, icon: Icon, label }) => (
							<NavLink
								key={label}
								to={to}
								className={({ isActive }) =>
									`transition-colors flex items-center space-x-2 ${
										isActive
											? "text-white font-semibold"
											: "text-gray-300 hover:text-white"
									}`
								}
							>
								<Icon className="w-4 h-4" />
								<span>{label}</span>
							</NavLink>
						))}

						{/* Auth section */}
						{isAuthenticated ? (
							<div className="flex items-center space-x-4">
								<span className="text-gray-300 text-sm">
									Welcome, {user?.username}
								</span>
								<button
									onClick={handleLogout}
									className="border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center space-x-2"
								>
									<FaSignOutAlt className="w-4 h-4" />
									<span>Logout</span>
								</button>
							</div>
						) : (
							<div className="flex items-center space-x-2">
								<NavLink
									to="/login"
									className="border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center space-x-2"
								>
									<FaUser className="w-4 h-4" />
									<span>Login</span>
								</NavLink>
								<NavLink
									to="/register"
									className="bg-white text-gray-900 hover:bg-gray-100 px-4 py-2 rounded transition-colors flex items-center space-x-2"
								>
									<FaUserPlus className="w-4 h-4" />
									<span>Sign Up</span>
								</NavLink>
							</div>
						)}
					</div>
				</div>

				{/* Mobile menu */}
				{isMenuOpen && (
					<div className="md:hidden mt-4 pb-4 border-t border-gray-700 pt-4 space-y-2">
						{visibleNavLinks.map(({ to, icon: Icon, label }) => (
							<NavLink
								key={label}
								to={to}
								onClick={() => setIsMenuOpen(false)}
								className={({ isActive }) =>
									`py-2 transition-colors flex items-center space-x-2 ${
										isActive
											? "text-white font-semibold"
											: "text-gray-300 hover:text-white"
									}`
								}
							>
								<Icon className="w-4 h-4" />
								<span>{label}</span>
							</NavLink>
						))}

						{/* Mobile auth section */}
						{isAuthenticated ? (
							<div className="space-y-2 pt-2 border-t border-gray-700">
								<div className="text-gray-300 text-sm text-center py-2">
									Welcome, {user?.username}
								</div>
								<button
									onClick={handleLogout}
									className="w-full border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center justify-center space-x-2"
								>
									<FaSignOutAlt className="w-4 h-4" />
									<span>Logout</span>
								</button>
							</div>
						) : (
							<div className="space-y-2 pt-2 border-t border-gray-700">
								<NavLink
									to="/login"
									onClick={() => setIsMenuOpen(false)}
									className="w-full border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center justify-center space-x-2"
								>
									<FaUser className="w-4 h-4" />
									<span>Login</span>
								</NavLink>
								<NavLink
									to="/register"
									onClick={() => setIsMenuOpen(false)}
									className="w-full bg-white text-gray-900 hover:bg-gray-100 px-4 py-2 rounded transition-colors flex items-center justify-center space-x-2"
								>
									<FaUserPlus className="w-4 h-4" />
									<span>Sign Up</span>
								</NavLink>
							</div>
						)}
					</div>
				)}
			</div>
		</nav>
	)
}
