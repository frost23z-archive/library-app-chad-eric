import type { HistoryModel } from "../models/HistoryModel"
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

	static async returnBook(token: string, bookId: number): Promise<string> {
		const response = await fetch(`${API_BASE_URL}/api/books/secure/return?bookId=${bookId}`, {
			method: "PUT",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json"
			}
		})

		if (!response.ok) {
			const errorText = await response.text()
			throw new Error(errorText || "Failed to return book")
		}

		return await response.text()
	}

	static async renewLoan(token: string, bookId: number): Promise<string> {
		const response = await fetch(
			`${API_BASE_URL}/api/books/secure/renew/loan?bookId=${bookId}`,
			{
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				}
			}
		)

		if (!response.ok) {
			const errorText = await response.text()
			throw new Error(errorText || "Failed to renew loan")
		}

		return await response.text()
	}

	static async getReadingHistory(
		token: string,
		page: number = 0,
		size: number = 10
	): Promise<{
		content: HistoryModel[]
		totalElements: number
		totalPages: number
		size: number
		number: number
	}> {
		const response = await fetch(
			`${API_BASE_URL}/api/books/secure/readinghistory?page=${page}&size=${size}`,
			{
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				}
			}
		)

		if (!response.ok) {
			throw new Error("Failed to fetch reading history")
		}

		return await response.json()
	}
}
