import { FaArrowRightLong } from "react-icons/fa6"

export default function ExploreTopBook() {
	return (
		<section className="relative py-10 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-800 overflow-hidden">
			{/* Decorative background elements */}
			<div className="absolute inset-0 opacity-20 overflow-hidden">
				<div className="absolute top-4 left-4 sm:top-10 sm:left-10 w-20 h-20 sm:w-32 sm:h-32 bg-yellow-400 rounded-full blur-xl"></div>
				<div className="absolute bottom-10 right-4 sm:bottom-20 sm:right-20 w-24 h-24 sm:w-40 sm:h-40 bg-pink-400 rounded-full blur-xl"></div>
				<div className="absolute top-1/2 left-1/4 sm:left-1/3 w-16 h-16 sm:w-24 sm:h-24 bg-cyan-400 rounded-full blur-lg"></div>
			</div>

			<div className="relative container mx-auto px-4 h-full flex items-center">
				<div className="max-w-3xl">
					<h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
						Find your next
						<span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
							{" "}
							adventure
						</span>
					</h1>
					<p className="text-xl text-purple-100 mb-8 max-w-2xl">
						Discover worlds beyond imagination. Where will your next chapter take you?
					</p>
					<div className="flex flex-col sm:flex-row gap-4">
						<a
							href="/search"
							className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 font-semibold rounded-full hover:from-yellow-300 hover:to-orange-300 transform hover:scale-105 transition-all duration-200 shadow-lg"
						>
							Explore top books
							<FaArrowRightLong className="ml-2 w-5 h-5" />
						</a>
						<a
							href="#"
							className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-purple-900 transition-all duration-200"
						>
							Browse categories
						</a>
					</div>
				</div>
			</div>
		</section>
	)
}
