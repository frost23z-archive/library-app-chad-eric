import { useEffect, useState } from "react"
import { useAuth } from "../services/auth/AuthContext"
import { ReviewService } from "../services/ReviewService"

interface ReviewFormProps {
	bookId: number
	onSubmitted?: () => void
}

export default function ReviewForm({ bookId, onSubmitted }: ReviewFormProps) {
	const { token } = useAuth()
	const [rating, setRating] = useState<number>(5)
	const [reviewDescription, setReviewDescription] = useState<string>("")
	const [error, setError] = useState<string>("")
	const [success, setSuccess] = useState<string>("")
	const [loading, setLoading] = useState<boolean>(false)
	const [userAlreadyReviewed, setUserAlreadyReviewed] = useState<boolean>(false)
	const [checkingReviewStatus, setCheckingReviewStatus] = useState<boolean>(true)

	useEffect(() => {
		const checkUserReviewStatus = async () => {
			if (token) {
				try {
					setCheckingReviewStatus(true)
					const hasReviewed = await ReviewService.hasUserReviewed(bookId, token)
					setUserAlreadyReviewed(hasReviewed)
				} catch (error) {
					console.error("Error checking review status:", error)
				} finally {
					setCheckingReviewStatus(false)
				}
			} else {
				setCheckingReviewStatus(false)
			}
		}

		checkUserReviewStatus()
	}, [bookId, token])

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		if (!token) return

		setError("")
		setSuccess("")
		setLoading(true)
		try {
			await ReviewService.submitReview({ bookId, rating, reviewDescription }, token)
			setSuccess("Review submitted. Thank you!")
			setReviewDescription("")
			setRating(5)
			setUserAlreadyReviewed(true)
			if (onSubmitted) onSubmitted()
		} catch (err: any) {
			setError(err.message || "Failed to submit review")
		} finally {
			setLoading(false)
		}
	}

	if (checkingReviewStatus) {
		return (
			<div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
				<p className="text-gray-600">Checking review status...</p>
			</div>
		)
	}

	if (userAlreadyReviewed) {
		return (
			<div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
				<p className="text-green-700 font-medium">✓ You have already reviewed this book</p>
				<p className="text-green-600 text-sm mt-1">Thank you for your feedback!</p>
			</div>
		)
	}

	return (
		<div className="bg-white rounded-lg shadow p-4 space-y-4">
			<h3 className="text-lg font-semibold text-gray-900 mb-3">Leave a Review</h3>
			<form onSubmit={handleSubmit} className="space-y-4">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
					<select
						value={rating}
						onChange={e => setRating(Number(e.target.value))}
						className="w-full border border-gray-300 rounded-lg p-2"
					>
						{[5, 4, 3, 2, 1].map(r => (
							<option key={r} value={r}>
								{r} star{r !== 1 ? "s" : ""}
							</option>
						))}
					</select>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">
						Your review (optional)
					</label>
					<textarea
						value={reviewDescription}
						onChange={e => setReviewDescription(e.target.value)}
						rows={4}
						className="w-full border border-gray-300 rounded-lg p-2"
						placeholder="Share your thoughts about this book"
					/>
				</div>
				<div className="flex items-center gap-3">
					<button
						type="submit"
						disabled={loading}
						className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg disabled:opacity-50 transition-colors"
					>
						{loading ? "Submitting..." : "Submit Review"}
					</button>
					{error && <span className="text-red-600 text-sm">{error}</span>}
					{success && <span className="text-green-600 text-sm">{success}</span>}
				</div>
			</form>
		</div>
	)
}
