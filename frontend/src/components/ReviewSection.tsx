import { useAuth } from "../services/auth/AuthContext"
import ReviewForm from "./ReviewForm"

interface ReviewSectionProps {
	bookId: number
	onReviewSubmitted?: () => void
}

export default function ReviewSection({ bookId, onReviewSubmitted }: ReviewSectionProps) {
	const { isAuthenticated } = useAuth()

	if (!isAuthenticated) {
		return (
			<div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
				<p className="text-blue-700 mb-2">Want to leave a review?</p>
				<p className="text-blue-600 text-sm">
					Sign in to share your thoughts about this book
				</p>
			</div>
		)
	}

	return <ReviewForm bookId={bookId} onSubmitted={onReviewSubmitted} />
}
