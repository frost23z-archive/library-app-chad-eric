import type { MessageModel } from "../models/MessageModel"

const API_BASE_URL = "http://localhost:8080"

export class MessageService {
	static async postMessage(token: string, title: string, question: string): Promise<string> {
		console.log("Posting message:", { title: title.trim(), question: question.trim() })

		const response = await fetch(`${API_BASE_URL}/api/messages/secure/add`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				title: title.trim(),
				question: question.trim()
			})
		})

		console.log("Response status:", response.status)

		if (!response.ok) {
			const errorText = await response.text()
			console.error("Error response:", errorText)
			throw new Error(errorText || "Failed to post message")
		}

		return await response.text()
	}

	static async getMessagesByUser(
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
			`${API_BASE_URL}/api/messages/secure/user?page=${page}&size=${size}`,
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
}
