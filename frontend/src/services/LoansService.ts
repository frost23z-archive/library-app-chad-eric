import type CurrentLoanModel from "../models/LoanModel"

const API_BASE_URL = "http://localhost:8080"

export class LoansService {
	static async getCurrentLoans(token: string): Promise<CurrentLoanModel[]> {
		const response = await fetch(`${API_BASE_URL}/api/books/secure/currentloans`, {
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json"
			}
		})

		if (!response.ok) {
			throw new Error("Failed to fetch current loans")
		}

		const data = await response.json()
		return data.map((loan: any) => ({
			book: {
				id: loan.book.id,
				title: loan.book.title,
				author: loan.book.author,
				description: loan.book.description,
				copies: loan.book.copies,
				copiesAvailable: loan.book.copiesAvailable,
				category: loan.book.category,
				img: loan.book.img
			},
			daysLeft: loan.daysLeft
		}))
	}
}