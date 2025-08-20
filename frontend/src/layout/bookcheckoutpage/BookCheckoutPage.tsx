import { useEffect, useState } from "react"
import { useParams } from "react-router"
import defaultBookImage from "../../Images/BooksImages/new-book-0.png"
import type BookModel from "../../models/BookModel"
import type ReviewModel from "../../models/ReviewModel"
import LoadingSpinner from "../../utils/LoadingSpinner"
import StarsReview from "../../utils/StarsReview"
import CheckoutAndReviewBox from "./components/CheckoutAndReviewBox"
import LatestReviews from "./components/LatestReviews"

export const BookCheckoutPage = () => {
	const [book, setBook] = useState<BookModel>()
	const [isLoading, setIsLoading] = useState(true)
	const [httpError, setHttpError] = useState(null)

	// Review State
	const [reviews, setReviews] = useState<ReviewModel[]>([])
	const [totalStars, setTotalStars] = useState(0)

	const { bookId } = useParams<{ bookId: string }>()

	// Fetch book details
	useEffect(() => {
		const fetchBook = async () => {
			const baseUrl: string = `http://localhost:8080/api/books/${bookId}`

			const response = await fetch(baseUrl)

			if (!response.ok) {
				throw new Error("Something went wrong!")
			}

			const responseJson = await response.json()

			const loadedBook: BookModel = {
				id: responseJson.id,
				title: responseJson.title,
				author: responseJson.author,
				description: responseJson.description,
				copies: responseJson.copies,
				copiesAvailable: responseJson.copiesAvailable,
				category: responseJson.category,
				img: responseJson.img
			}

			setBook(loadedBook)
			setIsLoading(false)
		}
		fetchBook().catch((error: any) => {
			setIsLoading(false)
			setHttpError(error.message)
		})
	}, [bookId])

	// Fetch reviews
	useEffect(() => {
		const fetchBookReviews = async () => {
			const reviewUrl: string = `http://localhost:8080/api/reviews/search/findByBookId?bookId=${bookId}`

			const responseReviews = await fetch(reviewUrl)

			if (!responseReviews.ok) {
				throw new Error("Something went wrong!")
			}

			const responseJsonReviews = await responseReviews.json()

			const responseData = responseJsonReviews._embedded.reviews

			const loadedReviews: ReviewModel[] = []

			let weightedStarReviews: number = 0

			for (const key in responseData) {
				loadedReviews.push({
					id: responseData[key].id,
					userEmail: responseData[key].userEmail,
					date: responseData[key].date,
					rating: responseData[key].rating,
					book_id: responseData[key].bookId,
					reviewDescription: responseData[key].reviewDescription
				})
				weightedStarReviews = weightedStarReviews + responseData[key].rating
			}

			if (loadedReviews) {
				const round = (
					Math.round((weightedStarReviews / loadedReviews.length) * 2) / 2
				).toFixed(1)
				setTotalStars(Number(round))
			}

			setReviews(loadedReviews)
		}

		fetchBookReviews().catch((error: any) => {
			setHttpError(error.message)
		})
	}, [bookId])

	if (isLoading) {
		return (
			<div className="flex-1 bg-gradient-to-b from-gray-50 to-white">
				<LoadingSpinner size="lg" className="pt-32" message="Loading book details..." />
			</div>
		)
	}

	if (httpError) {
		return (
			<div className="container mx-auto p-5">
				<p className="text-red-600 text-center">{httpError}</p>
			</div>
		)
	}

	return (
		<div className="bg-gray-50 min-h-screen">
			<div className="container mx-auto px-4 py-8">
				{/* Desktop View */}
				<div className="hidden lg:block">
					<div className="grid grid-cols-12 gap-8">
						{/* Book Image */}
						<div className="col-span-3">
							<div className="sticky top-6">
								{book?.img ? (
									<img
										src={book?.img}
										width="280"
										height="432"
										alt="Book"
										className="rounded-lg shadow-lg w-full max-w-[280px] mx-auto"
									/>
								) : (
									<img
										src={defaultBookImage}
										width="280"
										height="432"
										alt="Book"
										className="rounded-lg shadow-lg w-full max-w-[280px] mx-auto"
									/>
								)}
							</div>
						</div>

						{/* Book Details */}
						<div className="col-span-6">
							<div className="space-y-6">
								<div>
									<h1 className="text-4xl font-bold text-gray-900 mb-4">
										{book?.title}
									</h1>
									<h2 className="text-2xl font-semibold text-purple-600 mb-6">
										{book?.author}
									</h2>
									<p className="text-lg text-gray-700 leading-relaxed mb-8">
										{book?.description}
									</p>
									<div className="flex items-center gap-4">
										<StarsReview rating={totalStars} size={28} />
										<span className="text-lg text-gray-600">
											({reviews.length}{" "}
											{reviews.length === 1 ? "review" : "reviews"})
										</span>
									</div>
								</div>
							</div>
						</div>

						{/* Checkout Box */}
						<div className="col-span-3">
							<CheckoutAndReviewBox book={book} />
						</div>
					</div>
				</div>

				{/* Mobile View */}
				<div className="lg:hidden space-y-8">
					{/* Book Image */}
					<div className="flex justify-center">
						{book?.img ? (
							<img
								src={book?.img}
								alt="Book"
								className="rounded-lg shadow-lg max-w-[240px] w-full h-auto"
							/>
						) : (
							<img
								src={defaultBookImage}
								alt="Book"
								className="rounded-lg shadow-lg max-w-[240px] w-full h-auto"
							/>
						)}
					</div>

					{/* Book Details */}
					<div className="text-center space-y-6">
						<div>
							<h1 className="text-3xl font-bold text-gray-900 mb-3">{book?.title}</h1>
							<h2 className="text-xl font-semibold text-purple-600 mb-4">
								{book?.author}
							</h2>
							<p className="text-base text-gray-700 leading-relaxed mb-6 px-2">
								{book?.description}
							</p>
							<div className="flex justify-center items-center gap-3">
								<StarsReview rating={totalStars} size={24} />
								<span className="text-base text-gray-600">
									({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
								</span>
							</div>
						</div>
					</div>

					{/* Checkout Box */}
					<div>
						<CheckoutAndReviewBox book={book} />
					</div>
				</div>

				{/* Divider */}
				<hr className="my-12 border-gray-300" />

				{/* Latest Reviews Section */}
				<div>
					<LatestReviews reviews={reviews} bookId={book?.id} mobile={false} />
				</div>
			</div>
		</div>
	)
}
