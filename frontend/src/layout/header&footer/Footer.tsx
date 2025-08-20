import type { IconType } from "react-icons"
import { FaFacebook, FaGithub, FaTwitter } from "react-icons/fa"
import { Link } from "react-router"

interface FooterLink {
	label: string
	to: string
}

interface SocialLink {
	icon: IconType
	label: string
	href: string
}

export default function Footer() {
	const navLinks: FooterLink[] = [
		{ label: "Home", to: "/" },
		{ label: "Search Books", to: "/search" },
		{ label: "About", to: "#" }
	]

	const socialLinks: SocialLink[] = [
		{ icon: FaFacebook, label: "Facebook", href: "#" },
		{ icon: FaTwitter, label: "Twitter", href: "#" },
		{ icon: FaGithub, label: "GitHub", href: "#" }
	]

	return (
		<footer className="bg-gray-900 text-white">
			<div className="container mx-auto px-4 py-8">
				{/* Main Footer Content */}
				<div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
					<p className="text-gray-300 text-sm md:text-base text-center md:text-left">
						© 2025 Library App, Inc. All rights reserved.
					</p>
					<nav className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-6">
						{navLinks.map(({ label, to }) =>
							to === "#" ? (
								<a
									key={label}
									href={to}
									className="text-gray-300 hover:text-white transition-colors text-sm md:text-base"
								>
									{label}
								</a>
							) : (
								<Link
									key={label}
									to={to}
									className="text-gray-300 hover:text-white transition-colors text-sm md:text-base"
								>
									{label}
								</Link>
							)
						)}
					</nav>
				</div>

				{/* Bottom Section */}
				<div className="mt-6 pt-6 border-t border-gray-700">
					<div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
						<div className="text-sm text-gray-400 text-center md:text-left">
							Made with ❤️ for book lovers everywhere
						</div>
						<nav className="flex space-x-4">
							{socialLinks.map(({ icon: Icon, label, href }) => (
								<a
									key={label}
									href={href}
									className="text-gray-400 hover:text-white transition-colors p-1"
									aria-label={label}
								>
									<Icon className="h-5 w-5" />
								</a>
							))}
						</nav>
					</div>
				</div>
			</div>
		</footer>
	)
}
