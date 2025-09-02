import { useAuth0 } from "@auth0/auth0-react"
import { useState } from "react"
import type { IconType } from "react-icons"
import { FaBars, FaHome, FaSearch, FaSignOutAlt, FaTimes, FaUser } from "react-icons/fa"
import { LuLibrary } from "react-icons/lu"
import { NavLink } from "react-router"
import { InlineSpinner } from "../../utils/LoadingSpinner"

interface NavLinkItem {
	to: string
	icon: IconType
	label: string
}

export default function NavBar() {
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
	const { isAuthenticated, isLoading, loginWithPopup, logout } = useAuth0()

	const navLinks: NavLinkItem[] = [
		{ to: "/", icon: FaHome, label: "Home" },
		{ to: "/search", icon: FaSearch, label: "Search Books" }
	]

	const handleLogin = async () => {
		try {
			await loginWithPopup()
		} catch (error) {
			console.error("Login failed:", error)
		}
	}

	const handleLogout = () => {
		logout({
			logoutParams: {
				returnTo: window.location.origin
			}
		})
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
						{navLinks.map(({ to, icon: Icon, label }) => (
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
						{isLoading ? (
							<div className="flex items-center px-4 py-2">
								<InlineSpinner size="sm" className="text-gray-300" />
							</div>
						) : isAuthenticated ? (
							<>
								<button
									onClick={handleLogout}
									className="border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center space-x-2"
								>
									<FaSignOutAlt className="w-4 h-4" />
									<span>Logout</span>
								</button>
							</>
						) : (
							<button
								onClick={handleLogin}
								className="border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center space-x-2"
							>
								<FaUser className="w-4 h-4" />
								<span>Login</span>
							</button>
						)}
					</div>
				</div>

				{/* Mobile menu */}
				{isMenuOpen && (
					<div className="md:hidden mt-4 pb-4 border-t border-gray-700 pt-4 space-y-2">
						{navLinks.map(({ to, icon: Icon, label }) => (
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
						{isLoading ? (
							<div className="text-gray-300 py-2 text-center flex items-center justify-center">
								<InlineSpinner size="sm" className="text-gray-300" />
								<span className="ml-2">Loading...</span>
							</div>
						) : isAuthenticated ? (
							<>
								<button
									onClick={() => {
										handleLogout()
										setIsMenuOpen(false)
									}}
									className="w-full border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center justify-center space-x-2"
								>
									<FaSignOutAlt className="w-4 h-4" />
									<span>Logout</span>
								</button>
							</>
						) : (
							<button
								onClick={() => {
									handleLogin()
									setIsMenuOpen(false)
								}}
								className="border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors mt-4 flex items-center justify-center space-x-2"
							>
								<FaUser className="w-4 h-4" />
								<span>Login</span>
							</button>
						)}
					</div>
				)}
			</div>
		</nav>
	)
}
