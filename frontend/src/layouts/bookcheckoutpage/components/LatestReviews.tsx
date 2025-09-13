import { Link } from "react-router"
import type ReviewModel from "../../../models/ReviewModel"
import Review from "./Review"

export default function LatestReviews(props: {
	reviews: ReviewModel[]
	bookId: number | undefined
	mobile: boolean
}) {
	return (
		<div className="py-6">
			<div className="mb-6">
				<h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
					Latest Reviews
				</h2>
			</div>

			{props.reviews.length > 0 ? (
				<>
					<div className="space-y-4 sm:space-y-6">
						{props.reviews.slice(0, 3).map(eachReview => (
							<Review review={eachReview} key={eachReview.id} />
						))}
					</div>

					<div className="mt-6 sm:mt-8">
						<Link
							to={props.bookId ? `/reviews/${props.bookId}` : "#"}
							className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg text-sm sm:text-base"
						>
							Read all reviews
						</Link>
					</div>
				</>
			) : (
				<div className="mt-6 p-4 sm:p-6 bg-gray-50 rounded-lg border border-gray-200">
					<p className="text-base sm:text-lg text-gray-600 text-center">
						Currently there are no reviews for this book
					</p>
				</div>
			)}
		</div>
	)
}
