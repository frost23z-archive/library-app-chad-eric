import { useAuth0 } from "@auth0/auth0-react"
import { Link } from "react-router"
import { useLoginModal } from "../../../auth/LoginModalContext"
import img3 from "./../../../Images/PublicImages/image-3.jpg"

export default function LibraryServices() {
	const { isAuthenticated, isLoading } = useAuth0()
	const { openLoginModal } = useLoginModal()

	return (
		<section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
			<div className="container mx-auto px-4">
				<div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
					<div className="grid grid-cols-1 lg:grid-cols-2">
						{/* Content Side */}
						<div className="p-8 lg:p-12 flex flex-col justify-center">
							<div className="space-y-6">
								<div>
									<div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-medium mb-4">
										<svg
											className="w-4 h-4 mr-2"
											fill="currentColor"
											viewBox="0 0 20 20"
										>
											<path
												fillRule="evenodd"
												d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
												clipRule="evenodd"
											/>
										</svg>
										Need Help?
									</div>
									<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
										Can't find what you're looking for?
									</h2>
									<p className="text-lg text-gray-600 leading-relaxed">
										If you cannot find what you are looking for, send our
										library admin a personal message! We're here to help you
										discover your next great read.
									</p>
								</div>

								<div className="flex flex-col sm:flex-row gap-4">
									{isLoading ? null : isAuthenticated ? (
										<Link
											to="/messages"
											className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
										>
											Library Services
										</Link>
									) : (
										<button
											onClick={openLoginModal}
											className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
										>
											Sign up
										</button>
									)}
									<a
										href="#"
										className="inline-flex items-center justify-center px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-full hover:bg-purple-50 transition-all duration-200"
									>
										Browse FAQ
									</a>
								</div>

								{/* Stats */}
								<div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
									<div className="text-center">
										<div className="text-2xl font-bold text-purple-600">
											24h
										</div>
										<div className="text-sm text-gray-500">Response time</div>
									</div>
									<div className="text-center">
										<div className="text-2xl font-bold text-blue-600">98%</div>
										<div className="text-sm text-gray-500">Success rate</div>
									</div>
									<div className="text-center">
										<div className="text-2xl font-bold text-green-600">5k+</div>
										<div className="text-sm text-gray-500">Helped users</div>
									</div>
								</div>
							</div>
						</div>

						{/* Image Side */}
						<div className="relative">
							<img
								src={img3}
								alt="Library support"
								className="w-full h-full object-cover"
							/>
							<div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20"></div>
							<div className="absolute top-8 right-8">
								<div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
									<div className="flex items-center space-x-3">
										<div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
										<span className="text-sm font-medium text-gray-700">
											Admin online
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
