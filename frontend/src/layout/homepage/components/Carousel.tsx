import { useState } from "react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import { FaArrowRightLong } from "react-icons/fa6"
import CarouselBook from "./CarouselBook"

export default function Carousel() {
	const [currentSlide, setCurrentSlide] = useState(0)
	const totalSlides = 3
	const booksPerSlide = 5

	const nextSlide = () => {
		setCurrentSlide(prev => (prev + 1) % totalSlides)
	}

	const prevSlide = () => {
		setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides)
	}

	// Navigation button component
	const NavButton = ({
		direction,
		onClick,
		ariaLabel
	}: {
		direction: "prev" | "next"
		onClick: () => void
		ariaLabel: string
	}) => (
		<button
			onClick={onClick}
			className={`absolute ${
				direction === "prev" ? "left-2" : "right-2"
			} top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-20 border border-gray-200`}
			aria-label={ariaLabel}
		>
			{direction === "prev" ? (
				<FaChevronLeft className="w-5 h-5" />
			) : (
				<FaChevronRight className="w-5 h-5" />
			)}
		</button>
	)

	// Slide indicator component
	const SlideIndicator = ({
		index,
		isActive,
		onClick
	}: {
		index: number
		isActive: boolean
		onClick: () => void
	}) => (
		<button
			onClick={onClick}
			className={`w-3 h-3 rounded-full transition-all duration-200 ${
				isActive ? "bg-purple-600" : "bg-gray-300 hover:bg-gray-400"
			}`}
			aria-label={`Go to slide ${index + 1}`}
		/>
	)

	// Generate books array for a slide
	const renderBooksGrid = () => (
		<div className="grid grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 p-8">
			{Array.from({ length: booksPerSlide }).map((_, bookIndex) => (
				<CarouselBook key={bookIndex} />
			))}
		</div>
	)

	return (
		<section className="py-16 bg-gradient-to-b from-gray-50 to-white">
			<div className="container mx-auto px-4">
				{/* Header */}
				<div className="text-center mb-12">
					<h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Find your next "I stayed up too late reading" book
					</h3>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto">
						Curated recommendations from our community of book lovers
					</p>
				</div>

				{/* Desktop Carousel */}
				<div className="hidden lg:block relative">
					{/* Carousel Container */}
					<div className="overflow-hidden rounded-2xl relative">
						<div
							className="flex transition-transform duration-500 ease-in-out"
							style={{ transform: `translateX(-${currentSlide * 100}%)` }}
						>
							{Array.from({ length: totalSlides }).map((_, slideIndex) => (
								<div key={slideIndex} className="w-full flex-shrink-0">
									{renderBooksGrid()}
								</div>
							))}
						</div>

						{/* Navigation Buttons - positioned relative to the content area */}
						<NavButton
							direction="prev"
							onClick={prevSlide}
							ariaLabel="Previous books"
						/>
						<NavButton direction="next" onClick={nextSlide} ariaLabel="Next books" />
					</div>

					{/* Slide Indicators */}
					<div className="flex justify-center mt-6 space-x-2">
						{Array.from({ length: totalSlides }).map((_, index) => (
							<SlideIndicator
								key={index}
								index={index}
								isActive={index === currentSlide}
								onClick={() => setCurrentSlide(index)}
							/>
						))}
					</div>
				</div>

				{/* Mobile/Tablet Grid */}
				<div className="lg:hidden">
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
						{Array.from({ length: 3 }).map((_, index) => (
							<CarouselBook key={index} />
						))}
					</div>
				</div>

				{/* View More Button */}
				<div className="text-center mt-12">
					<a
						href="#"
						className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
					>
						View All Books
						<FaArrowRightLong className="ml-2 w-5 h-5" />
					</a>
				</div>
			</div>
		</section>
	)
}
