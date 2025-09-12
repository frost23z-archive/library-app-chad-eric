import type ReviewModel from "../../../models/ReviewModel"
import StarsReview from "../../../utils/StarsReview"

export default function Review(props: { review: ReviewModel }) {
	const date = new Date(props.review.date)

	const longMonth = date.toLocaleString("en-us", { month: "long" })
	const dateDay = date.getDate()
	const dateYear = date.getFullYear()

	const dateRender = longMonth + " " + dateDay + ", " + dateYear

	return (
		<div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
			<div className="space-y-3 sm:space-y-4">
				{/* User and Date Info */}
				<div className="flex flex-col gap-2 sm:gap-3">
					<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
						<h5 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
							{props.review.userEmail}
						</h5>
						<span className="text-xs sm:text-sm text-gray-500 sm:text-right">
							{dateRender}
						</span>
					</div>
					<div className="flex items-center gap-2">
						<StarsReview rating={props.review.rating} size={16} />
						<span className="text-xs sm:text-sm text-gray-500">
							({props.review.rating}/5)
						</span>
					</div>
				</div>

				{/* Review Content */}
				{props.review.reviewDescription && (
					<div className="border-t border-gray-100 pt-3 sm:pt-4">
						<p className="text-sm sm:text-base text-gray-700 leading-relaxed">
							{props.review.reviewDescription}
						</p>
					</div>
				)}
			</div>
		</div>
	)
}
