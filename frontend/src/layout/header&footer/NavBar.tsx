import { useState } from "react"
import type { IconType } from "react-icons"
import { FaBars, FaHome, FaSearch, FaTimes, FaUser } from "react-icons/fa"
import { LuLibrary } from "react-icons/lu"

interface NavLink {
	href: string
	icon: IconType
	label: string
}

export default function NavBar() {
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

	const navLinks: NavLink[] = [
		{ href: "#", icon: FaHome, label: "Home" },
		{ href: "#", icon: FaSearch, label: "Search Books" }
	]

	return (
		<nav className="bg-gray-900 py-4 sticky top-0 z-50 shadow-lg">
			<div className="container mx-auto px-4">
				<div className="flex justify-between items-center">
					{/* Logo */}
					<div className="flex items-center space-x-2">
						<LuLibrary className="text-white text-2xl" />
						<span className="text-white text-xl sm:text-2xl font-bold">
							Library App
						</span>
					</div>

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
						<div className="flex space-x-6">
							{navLinks.map(({ href, icon: Icon, label }) => (
								<a
									key={label}
									href={href}
									className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2"
								>
									<Icon className="w-4 h-4" />
									<span>{label}</span>
								</a>
							))}
						</div>
						<a
							href="#"
							className="border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors flex items-center space-x-2"
						>
							<FaUser className="w-4 h-4" />
							<span>Login</span>
						</a>
					</div>
				</div>

				{/* Mobile menu */}
				{isMenuOpen && (
					<div className="md:hidden mt-4 pb-4 border-t border-gray-700 pt-4">
						<div className="flex flex-col space-y-2">
							{navLinks.map(({ href, icon: Icon, label }) => (
								<a
									key={label}
									href={href}
									onClick={() => setIsMenuOpen(false)}
									className="text-gray-300 hover:text-white py-2 transition-colors flex items-center space-x-2"
								>
									<Icon className="w-4 h-4" />
									<span>{label}</span>
								</a>
							))}
							<a
								href="#"
								onClick={() => setIsMenuOpen(false)}
								className="border border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-4 py-2 rounded transition-colors mt-4 flex items-center justify-center space-x-2"
							>
								<FaUser className="w-4 h-4" />
								<span>Login</span>
							</a>
						</div>
					</div>
				)}
			</div>
		</nav>
	)
}
