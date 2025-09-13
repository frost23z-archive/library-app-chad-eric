import { useState, useEffect } from "react"
import { ReviewService } from "../services/ReviewService"
import { useAuth } from "../services/auth/AuthContext"

interface ReviewFormProps {
	bookId: number
	onSubmitted?: () => void
}

export default function ReviewForm({ bookId, onSubmitted }: ReviewFormProps) {
	const [rating, setRating] = useState<number>(0)
	const [reviewDescription, setReviewDescription] = useState<string>("")
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const [hasReviewed, setHasReviewed] = useState<boolean>(false)
	const [checkingReviewStatus, setCheckingReviewStatus] = useState<boolean>(true)
	const [error, setError] = useState<string>("")

	const { token } = useAuth()

	useEffect(() => {
		const checkReviewStatus = async () => {
			if (!token) {
				console.log("No access token, skipping review check")
				setCheckingReviewStatus(false)
				return
			}

			try {
				setCheckingReviewStatus(true)
				console.log(`Checking if user has reviewed book ${bookId}`)
				const result = await ReviewService.hasUserReviewed(bookId, token)
				console.log(`Review check result for book ${bookId}:`, result)
				setHasReviewed(result)
			} catch (error) {
				console.error("Error checking review status:", error)
				// On error, allow the form to show (better UX than blocking)
				setHasReviewed(false)
			} finally {
				setCheckingReviewStatus(false)
			}
		}

		checkReviewStatus()
	}, [bookId, token])

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		
		if (rating === 0) {
			setError("Please select a rating")
			return
		}

		if (reviewDescription.trim() === "") {
			setError("Please write a review")
			return
		}

		if (!token) {
			setError("Authentication required")
			return
		}

		setIsLoading(true)
		setError("")

		try {
			await ReviewService.submitReview(
				{ bookId, rating, reviewDescription },
				token
			)
			setRating(0)
			setReviewDescription("")
			setHasReviewed(true) // Update local state immediately
			if (onSubmitted) {
				onSubmitted()
			}
		} catch (error) {
			console.error("Error submitting review:", error)
			if (error instanceof Error) {
				if (error.message.includes("already reviewed")) {
					setHasReviewed(true)
					setError("You have already reviewed this book")
				} else {
					setError(error.message || "Failed to submit review")
				}
			} else {
				setError("Failed to submit review")
			}
		} finally {
			setIsLoading(false)
		}
	}

	// Show loading state while checking review status
	if (checkingReviewStatus) {
		return (
			<div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
				<p className="text-gray-600">Checking review status...</p>
			</div>
		)
	}

	// Show message if user has already reviewed
	if (hasReviewed) {
		return (
			<div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
				<p className="text-green-700">✓ You have already reviewed this book</p>
				<p className="text-green-600 text-sm mt-1">
					Thank you for sharing your thoughts!
				</p>
			</div>
		)
	}

	return (
		<div className="bg-white border border-gray-200 rounded-lg p-6">
			<h3 className="text-lg font-semibold mb-4">Leave a Review</h3>
			
			{error && (
				<div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
					<p className="text-red-700 text-sm">{error}</p>
				</div>
			)}

			<form onSubmit={handleSubmit}>
				<div className="mb-4">
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Rating
					</label>
					<div className="flex space-x-1">
						{[1, 2, 3, 4, 5].map((star) => (
							<button
								key={star}
								type="button"
								onClick={() => setRating(star)}
								className={`text-2xl ${
									star <= rating ? "text-yellow-400" : "text-gray-300"
								} hover:text-yellow-400 transition-colors`}
							>
								★
							</button>
						))}
					</div>
				</div>

				<div className="mb-4">
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Review
					</label>
					<textarea
						value={reviewDescription}
						onChange={(e) => setReviewDescription(e.target.value)}
						className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
						rows={4}
						placeholder="Share your thoughts about this book..."
						disabled={isLoading}
					/>
				</div>

				<button
					type="submit"
					disabled={isLoading}
					className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
				>
					{isLoading ? "Submitting..." : "Submit Review"}
				</button>
			</form>
		</div>
	)
}
