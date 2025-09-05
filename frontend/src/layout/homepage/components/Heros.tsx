import { useAuth0 } from "@auth0/auth0-react"
import { Link } from "react-router"
import { useLoginModal } from "../../../auth/LoginModalContext"
import img2 from "./../../../Images/PublicImages/image-2.jpg"
import img1 from "./../../../Images/PublicImages/image-4.jpg"

export default function Heros() {
	const { isAuthenticated, isLoading } = useAuth0()
	const { openLoginModal } = useLoginModal()

	return (
		<section className="py-16 bg-white">
			<div className="container mx-auto px-4">
				{/* First Hero Section */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
					<div className="relative">
						<img
							src={img1}
							alt="Reading enthusiast"
							className="w-full h-96 object-cover rounded-3xl shadow-2xl"
						/>
						<div className="absolute -bottom-3 -right-3 sm:-bottom-6 sm:-right-6 w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl opacity-80"></div>
					</div>
					<div className="space-y-6">
						<h2 className="text-3xl md:text-4xl font-bold text-gray-900">
							What have you been reading?
						</h2>
						<p className="text-lg text-gray-600 leading-relaxed">
							The library team would love to know what you have been reading. Whether
							it's to learn a new skill or grow within one, we'll be able to provide
							the top content for you!
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							{isLoading ? null : isAuthenticated ? (
								<Link
									to="/search"
									className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
								>
									Explore top books
								</Link>
							) : (
								<button
									onClick={openLoginModal}
									className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
								>
									Sign up
								</button>
							)}
						</div>
					</div>
				</div>

				{/* Second Hero Section */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					<div className="space-y-6 lg:order-1">
						<h2 className="text-3xl md:text-4xl font-bold text-gray-900">
							Our collection is always changing!
						</h2>
						<p className="text-lg text-gray-600 leading-relaxed">
							Try to check in daily as our collection is always changing! We work
							nonstop to provide the most accurate book selection possible for our
							readers. We are diligent about our book selection and our books are
							always going to be our top priority.
						</p>
						<div className="grid grid-cols-2 gap-4 pt-4">
							<div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100">
								<div className="text-2xl font-bold text-purple-600">500+</div>
								<div className="text-sm text-gray-600">New books monthly</div>
							</div>
							<div className="bg-gradient-to-br from-green-50 to-blue-50 p-4 rounded-xl border border-green-100">
								<div className="text-2xl font-bold text-blue-600">24/7</div>
								<div className="text-sm text-gray-600">Collection updates</div>
							</div>
						</div>
					</div>
					<div className="relative lg:order-2">
						<img
							src={img2}
							alt="Library collection"
							className="w-full h-96 object-cover rounded-3xl shadow-2xl"
						/>
						<div className="absolute -top-3 -left-3 sm:-top-6 sm:-left-6 w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl opacity-80"></div>
					</div>
				</div>
			</div>
		</section>
	)
}
