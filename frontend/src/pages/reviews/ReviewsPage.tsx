import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { Pagination } from "../../components/Pagination"
import Review from "../../layouts/bookcheckoutpage/components/Review"
import type ReviewModel from "../../models/ReviewModel"
import { ReviewService } from "../../services/ReviewService"
import LoadingSpinner from "../../utils/LoadingSpinner"

export default function ReviewsPage() {
	const { bookId } = useParams<{ bookId: string }>()
	const [reviews, setReviews] = useState<ReviewModel[]>([])
	const [currentPage, setCurrentPage] = useState(1)
	const [totalPages, setTotalPages] = useState(0)
	const [totalElements, setTotalElements] = useState(0)
	const [isLoading, setIsLoading] = useState(true)
	const [httpError, setHttpError] = useState<string | null>(null)
	const pageSize = 5

	useEffect(() => {
		const fetchReviews = async () => {
			if (!bookId) return

			try {
				setIsLoading(true)
				const data = await ReviewService.getReviews(
					Number(bookId),
					currentPage - 1,
					pageSize
				)
				setTotalPages(data.totalPages)
				setTotalElements(data.totalElements)

				const loaded: ReviewModel[] = data.content.map((r: any) => ({
					id: r.id,
					userEmail: r.userEmail,
					date: r.date,
					rating: r.rating,
					book_id: r.bookId,
					reviewDescription: r.reviewDescription
				}))
				setReviews(loaded)
			} catch (e: any) {
				setHttpError(e.message)
			} finally {
				setIsLoading(false)
			}
		}

		fetchReviews()
		window.scrollTo(0, 0)
	}, [bookId, currentPage])

	if (isLoading) {
		return (
			<div className="flex-1 bg-gradient-to-b from-gray-50 to-white">
				<LoadingSpinner size="lg" className="pt-32" message="Loading reviews..." />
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
		<div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
			<div className="container mx-auto px-4 py-8">
				<div className="mb-6">
					<Link
						to={`/checkout/${bookId}`}
						className="text-purple-600 hover:text-purple-800 text-sm mb-2 inline-block"
					>
						← Back to book details
					</Link>
					<h1 className="text-2xl font-bold">All Reviews ({totalElements})</h1>
				</div>

				{reviews.length > 0 ? (
					<>
						<div className="space-y-4">
							{reviews.map(r => (
								<Review key={r.id} review={r} />
							))}
						</div>
						{totalPages > 1 && (
							<Pagination
								currentPage={currentPage}
								totalPages={totalPages}
								paginate={setCurrentPage}
							/>
						)}
					</>
				) : (
					<div className="text-center py-12">
						<p className="text-gray-600 text-lg">No reviews yet for this book.</p>
						<Link
							to={`/checkout/${bookId}`}
							className="text-purple-600 hover:text-purple-800 mt-4 inline-block"
						>
							Be the first to leave a review!
						</Link>
					</div>
				)}
			</div>
		</div>
	)
}
