import { useEffect, useState } from "react"
import type MessageModel from "../models/MessageModel"
import { AdminService } from "../services/AdminService"
import { useAuth } from "../services/auth/AuthContext"
import NotificationModal from "./NotificationModal"

export default function AdminMessages() {
	const { token } = useAuth()
	const [messages, setMessages] = useState<MessageModel[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [selectedMessage, setSelectedMessage] = useState<MessageModel | null>(null)
	const [responseText, setResponseText] = useState("")
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [modal, setModal] = useState<{
		isOpen: boolean
		title: string
		message: string
		type: "success" | "error"
	}>({
		isOpen: false,
		title: "",
		message: "",
		type: "success"
	})

	const showModal = (title: string, message: string, type: "success" | "error") => {
		setModal({
			isOpen: true,
			title,
			message,
			type
		})
	}

	const closeModal = () => {
		setModal(prev => ({ ...prev, isOpen: false }))
	}

	useEffect(() => {
		fetchMessages()
	}, [])

	const fetchMessages = async () => {
		if (!token) return

		try {
			const response = await AdminService.getMessages(token, 0, 50)
			setMessages(response.content)
		} catch (error) {
			showModal("Error", "Failed to fetch messages", "error")
		} finally {
			setIsLoading(false)
		}
	}

	const handleSelectMessage = (message: MessageModel) => {
		setSelectedMessage(message)
		setResponseText("")
	}

	const handleCloseResponse = () => {
		setSelectedMessage(null)
		setResponseText("")
	}

	const handleSubmitResponse = async () => {
		if (!selectedMessage || !token || !responseText.trim()) return

		try {
			setIsSubmitting(true)

			const requestData = {
				id: selectedMessage.id,
				response: responseText.trim()
			}

			await AdminService.respondToMessage(token, requestData)

			showModal(
				"Response Sent",
				`Your response has been sent to ${selectedMessage.userEmail}`,
				"success"
			)

			// Refresh messages and close modal
			await fetchMessages()
			handleCloseResponse()
		} catch (error) {
			showModal(
				"Error",
				error instanceof Error ? error.message : "Failed to send response",
				"error"
			)
		} finally {
			setIsSubmitting(false)
		}
	}

	if (isLoading) {
		return (
			<div className="flex justify-center py-12">
				<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
			</div>
		)
	}

	return (
		<>
			<div className="max-w-6xl mx-auto p-6">
				<h2 className="text-2xl font-bold text-gray-900 mb-6">User Messages</h2>

				{messages.length > 0 ? (
					<div className="space-y-4">
						{messages.map(message => (
							<div key={message.id} className="bg-white rounded-lg shadow-md p-6">
								<div className="flex justify-between items-start mb-4">
									<div>
										<h3 className="font-semibold text-gray-900">
											{message.title}
										</h3>
										<p className="text-sm text-gray-600">
											From: {message.userEmail}
										</p>
									</div>
									<span
										className={`px-2 py-1 rounded text-xs font-medium ${
											message.closed
												? "bg-green-100 text-green-800"
												: "bg-yellow-100 text-yellow-800"
										}`}
									>
										{message.closed ? "Closed" : "Open"}
									</span>
								</div>

								<div className="mb-4">
									<p className="text-gray-700">{message.question}</p>
								</div>

								{message.response && (
									<div className="mb-4 p-4 bg-blue-50 rounded-lg">
										<h4 className="font-medium text-blue-900 mb-2">
											Admin Response:
										</h4>
										<p className="text-blue-800">{message.response}</p>
									</div>
								)}

								{!message.closed && (
									<button
										onClick={() => handleSelectMessage(message)}
										className="px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-colors"
									>
										Respond to Message
									</button>
								)}
							</div>
						))}
					</div>
				) : (
					<div className="text-center py-12">
						<p className="text-gray-600">No messages found.</p>
					</div>
				)}
			</div>

			{/* Response Modal */}
			{selectedMessage && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
						<div className="p-6">
							<h3 className="text-lg font-semibold text-gray-900 mb-4">
								Respond to Message
							</h3>

							<div className="mb-4 p-4 bg-gray-50 rounded-lg">
								<h4 className="font-medium text-gray-900 mb-2">
									Original Message:
								</h4>
								<p className="text-sm text-gray-600 mb-1">
									From: {selectedMessage.userEmail}
								</p>
								<p className="text-sm text-gray-600 mb-2">
									Subject: {selectedMessage.title}
								</p>
								<p className="text-gray-700">{selectedMessage.question}</p>
							</div>

							<div className="mb-4">
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Your Response
								</label>
								<textarea
									value={responseText}
									onChange={e => setResponseText(e.target.value)}
									placeholder="Type your response here..."
									rows={6}
									className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
								/>
							</div>

							<div className="flex justify-end gap-3">
								<button
									onClick={handleCloseResponse}
									disabled={isSubmitting}
									className="px-4 py-2 text-gray-700 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
								>
									Cancel
								</button>
								<button
									onClick={handleSubmitResponse}
									disabled={isSubmitting || !responseText.trim()}
									className="px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
								>
									{isSubmitting ? "Sending..." : "Send Response"}
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			<NotificationModal
				isOpen={modal.isOpen}
				onClose={closeModal}
				title={modal.title}
				message={modal.message}
				type={modal.type}
			/>
		</>
	)
}
