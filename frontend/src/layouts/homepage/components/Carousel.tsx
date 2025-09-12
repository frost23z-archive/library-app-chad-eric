import { useEffect, useState } from "react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import { FaArrowRightLong } from "react-icons/fa6"
import type BookModel from "../../../models/BookModel"
import ErrorMessage from "../../../utils/ErrorMessage"
import LoadingSpinner from "../../../utils/LoadingSpinner"
import CarouselBook from "./CarouselBook"

interface ApiResponse {
	_embedded: {
		books: BookModel[]
	}
}

export default function Carousel() {
	const [currentSlide, setCurrentSlide] = useState(0)
	const [books, setBooks] = useState<BookModel[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	const totalSlides = 3
	const booksPerSlide = 5

	// Fetch books from API
	useEffect(() => {
		const fetchBooks = async () => {
			try {
				setLoading(true)
				const response = await fetch("http://localhost:8080/api/books")

				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`)
				}

				const data: ApiResponse = await response.json()

				if (data._embedded && data._embedded.books) {
					setBooks(data._embedded.books)
				} else {
					throw new Error("Invalid API response format")
				}
			} catch (err) {
				console.error("Error fetching books:", err)
				setError(err instanceof Error ? err.message : "Failed to fetch books")
			} finally {
				setLoading(false)
			}
		}

		fetchBooks()
	}, [])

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
	const renderBooksGrid = (slideIndex: number) => {
		const startIndex = slideIndex * booksPerSlide
		const slideBooks = books.slice(startIndex, startIndex + booksPerSlide)

		// Fill empty slots if we don't have enough books
		const booksToShow = Array.from(
			{ length: booksPerSlide },
			(_, index) => slideBooks[index] || null
		)

		return (
			<div className="grid grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 p-8">
				{booksToShow.map((book, bookIndex) => (
					<CarouselBook
						key={book?.id || `empty-${slideIndex}-${bookIndex}`}
						book={book}
					/>
				))}
			</div>
		)
	}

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
					{loading ? (
						<LoadingSpinner size="lg" className="h-96" message="Loading books..." />
					) : error ? (
						<div className="h-96">
							<ErrorMessage
								message={error}
								onRetry={() => window.location.reload()}
							/>
						</div>
					) : (
						<>
							{/* Carousel Container */}
							<div className="overflow-hidden rounded-2xl relative">
								<div
									className="flex transition-transform duration-500 ease-in-out"
									style={{ transform: `translateX(-${currentSlide * 100}%)` }}
								>
									{Array.from({ length: totalSlides }).map((_, slideIndex) => (
										<div key={slideIndex} className="w-full flex-shrink-0">
											{renderBooksGrid(slideIndex)}
										</div>
									))}
								</div>

								{/* Navigation Buttons - positioned relative to the content area */}
								<NavButton
									direction="prev"
									onClick={prevSlide}
									ariaLabel="Previous books"
								/>
								<NavButton
									direction="next"
									onClick={nextSlide}
									ariaLabel="Next books"
								/>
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
						</>
					)}
				</div>

				{/* Mobile/Tablet Grid - Show same books as desktop for consistency */}
				<div className="lg:hidden">
					{loading ? (
						<LoadingSpinner size="md" className="h-64" message="Loading books..." />
					) : error ? (
						<ErrorMessage message={error} onRetry={() => window.location.reload()} />
					) : (
						<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
							{books
								.slice(
									currentSlide * booksPerSlide,
									(currentSlide + 1) * booksPerSlide
								)
								.map((book, index) => (
									<CarouselBook key={book?.id || index} book={book} />
								))}
						</div>
					)}

					{/* Mobile Navigation */}
					{books.length > 3 && (
						<div className="flex justify-center items-center mt-6 gap-4">
							<button
								onClick={prevSlide}
								disabled={currentSlide === 0}
								className="p-2 bg-white border border-gray-300 rounded-full shadow-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
								aria-label="Previous books"
							>
								<FaChevronLeft className="w-4 h-4" />
							</button>

							<div className="flex space-x-2">
								{Array.from({ length: totalSlides }).map((_, index) => (
									<button
										key={index}
										onClick={() => setCurrentSlide(index)}
										className={`w-2 h-2 rounded-full transition-all duration-200 ${
											index === currentSlide ? "bg-purple-600" : "bg-gray-300"
										}`}
										aria-label={`Go to slide ${index + 1}`}
									/>
								))}
							</div>

							<button
								onClick={nextSlide}
								disabled={currentSlide === totalSlides - 1}
								className="p-2 bg-white border border-gray-300 rounded-full shadow-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
								aria-label="Next books"
							>
								<FaChevronRight className="w-4 h-4" />
							</button>
						</div>
					)}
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
