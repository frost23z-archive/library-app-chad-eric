import type MessageModel from "../models/MessageModel"

const API_BASE_URL = "http://localhost:8080"

export interface AddBookRequest {
	title: string
	author: string
	description: string
	copies: number
	category: string
	img?: string
}

export class AdminService {
	static async addBook(token: string, bookRequest: AddBookRequest): Promise<string> {
		const response = await fetch(`${API_BASE_URL}/api/admin/secure/add/book`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify(bookRequest)
		})

		if (!response.ok) {
			const errorText = await response.text()
			throw new Error(errorText || "Failed to add book")
		}

		return await response.text()
	}

	static async increaseBookQuantity(token: string, bookId: number): Promise<string> {
		const response = await fetch(
			`${API_BASE_URL}/api/admin/secure/increase/book/quantity?bookId=${bookId}`,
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
			throw new Error(errorText || "Failed to increase book quantity")
		}

		return await response.text()
	}

	static async decreaseBookQuantity(token: string, bookId: number): Promise<string> {
		const response = await fetch(
			`${API_BASE_URL}/api/admin/secure/decrease/book/quantity?bookId=${bookId}`,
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
			throw new Error(errorText || "Failed to decrease book quantity")
		}

		return await response.text()
	}

	static async deleteBook(token: string, bookId: number): Promise<string> {
		const response = await fetch(
			`${API_BASE_URL}/api/admin/secure/delete/book?bookId=${bookId}`,
			{
				method: "DELETE",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				}
			}
		)

		if (!response.ok) {
			const errorText = await response.text()
			throw new Error(errorText || "Failed to delete book")
		}

		return await response.text()
	}

	static async getMessages(
		token: string,
		page: number = 0,
		size: number = 5
	): Promise<{
		content: MessageModel[]
		totalElements: number
		totalPages: number
		size: number
		number: number
	}> {
		const response = await fetch(
			`${API_BASE_URL}/api/admin/secure/messages?page=${page}&size=${size}`,
			{
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				}
			}
		)

		if (!response.ok) {
			throw new Error("Failed to fetch messages")
		}

		return await response.json()
	}

	static async getOpenMessages(
		token: string,
		page: number = 0,
		size: number = 5
	): Promise<{
		content: MessageModel[]
		totalElements: number
		totalPages: number
		size: number
		number: number
	}> {
		const response = await fetch(
			`${API_BASE_URL}/api/admin/secure/messages?page=${page}&size=${size}`,
			{
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				}
			}
		)

		if (!response.ok) {
			throw new Error("Failed to fetch messages")
		}

		return await response.json()
	}

	static async respondToMessage(
		token: string,
		request: { id: number; response: string }
	): Promise<string> {
		const apiResponse = await fetch(
			`${API_BASE_URL}/api/admin/secure/message?messageId=${request.id}`,
			{
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ response: request.response })
			}
		)

		if (!apiResponse.ok) {
			const errorText = await apiResponse.text()
			throw new Error(errorText || "Failed to send response")
		}

		return await apiResponse.text()
	}
}
