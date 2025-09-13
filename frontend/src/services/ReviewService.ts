export interface ReviewRequest {
	bookId: number
	rating: number
	reviewDescription?: string
}

export interface ReviewResponse {
	id: number
	userEmail: string
	date: string
	rating: number
	bookId: number
	reviewDescription?: string
}

export interface ReviewsPageResponse {
	content: ReviewResponse[]
	totalPages: number
	totalElements: number
	size: number
	number: number
}

const API_BASE_URL = "http://localhost:8080"

export class ReviewService {
	static async submitReview(request: ReviewRequest, token: string): Promise<void> {
		const response = await fetch(`${API_BASE_URL}/api/reviews/secure`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				bookId: request.bookId,
				rating: request.rating,
				reviewDescription:
					request.reviewDescription && request.reviewDescription.trim()
						? request.reviewDescription
						: undefined
			})
		})

		if (!response.ok) {
			const text = await response.text()
			throw new Error(text || "Failed to submit review")
		}
	}

	static async hasUserReviewed(bookId: number, token: string): Promise<boolean> {
		try {
			console.log(`Making request to check review status for book ${bookId}`)
			const response = await fetch(
				`${API_BASE_URL}/api/reviews/secure/user?bookId=${bookId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`
					}
				}
			)

			console.log(`Review check response status: ${response.status}`)

			if (!response.ok) {
				console.error(`Review check failed with status: ${response.status}`)
				return false
			}

			const result = await response.json()
			console.log(`Review check result: ${result}`)
			return result
		} catch (error) {
			console.error("Error in hasUserReviewed:", error)
			return false
		}
	}

	static async getReviews(
		bookId: number,
		page: number = 0,
		size: number = 5
	): Promise<ReviewsPageResponse> {
		const response = await fetch(
			`${API_BASE_URL}/api/reviews/list?bookId=${bookId}&page=${page}&size=${size}`
		)

		if (!response.ok) {
			throw new Error("Failed to load reviews")
		}

		return await response.json()
	}
}
