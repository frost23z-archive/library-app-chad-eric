import { FaArrowRightLong } from "react-icons/fa6"
import { LinkIconButton } from "../../../utils/Button"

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
					<div className="flex justify-start">
						<LinkIconButton
							to="/search"
							variant="secondary"
							size="lg"
							icon={<FaArrowRightLong className="w-5 h-5" />}
							iconPosition="right"
						>
							Explore our catalog
						</LinkIconButton>
					</div>
				</div>
			</div>
		</section>
	)
}
