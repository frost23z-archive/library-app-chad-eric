import { useEffect, useState } from "react"
import type { MessageModel } from "../models/MessageModel"
import { useAuth } from "../services/auth/AuthContext"
import { MessageService } from "../services/MessageService"

export const Messages = () => {
	const { user, token } = useAuth()
	const [isLoadingMessages, setIsLoadingMessages] = useState(true)
	const [httpError, setHttpError] = useState<string | null>(null)
	const [messages, setMessages] = useState<MessageModel[]>([])
	const [currentPage, setCurrentPage] = useState(0)
	const [totalPages, setTotalPages] = useState(0)
	const messagesPerPage = 5

	useEffect(() => {
		const fetchUserMessages = async () => {
			if (!user || !token) {
				setIsLoadingMessages(false)
				return
			}

			try {
				setIsLoadingMessages(true)
				const response = await MessageService.getMessagesByUser(
					token,
					currentPage,
					messagesPerPage
				)
				setMessages(response.content)
				setTotalPages(response.totalPages)
			} catch (error) {
				setHttpError(error instanceof Error ? error.message : "Failed to fetch messages")
			} finally {
				setIsLoadingMessages(false)
			}
		}

		fetchUserMessages()
	}, [user, token, currentPage])

	if (isLoadingMessages) {
		return (
			<div className="flex justify-center py-12">
				<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
			</div>
		)
	}

	if (httpError) {
		return (
			<div className="bg-red-50 border border-red-200 rounded-md p-4">
				<p className="text-red-800">{httpError}</p>
			</div>
		)
	}

	const paginate = (pageNumber: number) => setCurrentPage(pageNumber)

	return (
		<div className="space-y-4">
			{messages.length > 0 ? (
				<>
					<h3 className="text-lg font-semibold text-gray-900">Current Q&A:</h3>
					{messages.map(message => (
						<div key={message.id} className="bg-white rounded-lg shadow-md p-6">
							<div className="border-b border-gray-200 pb-4 mb-4">
								<h4 className="text-lg font-medium text-gray-900">
									Case #{message.id}: {message.title}
								</h4>
								<p className="text-sm text-gray-600 mt-1">{message.userEmail}</p>
								<p className="text-gray-700 mt-2">{message.question}</p>
							</div>

							<div>
								<h5 className="text-md font-medium text-gray-900 mb-2">
									Response:
								</h5>
								{message.response && message.adminEmail ? (
									<>
										<p className="text-sm text-gray-600">
											{message.adminEmail} (admin)
										</p>
										<p className="text-gray-700 mt-1">{message.response}</p>
									</>
								) : (
									<p className="text-gray-500 italic">
										Pending response from administration. Please be patient.
									</p>
								)}
							</div>
						</div>
					))}

					{/* Pagination */}
					{totalPages > 1 && (
						<div className="flex justify-center mt-6">
							<div className="flex space-x-2">
								{currentPage > 0 && (
									<button
										onClick={() => paginate(currentPage - 1)}
										className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
									>
										Previous
									</button>
								)}

								<span className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-300 rounded-md">
									Page {currentPage + 1} of {totalPages}
								</span>

								{currentPage < totalPages - 1 && (
									<button
										onClick={() => paginate(currentPage + 1)}
										className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
									>
										Next
									</button>
								)}
							</div>
						</div>
					)}
				</>
			) : (
				<div className="text-center py-8">
					<h3 className="text-lg font-medium text-gray-900 mb-2">No Messages Yet</h3>
					<p className="text-gray-600">All questions you submit will be shown here</p>
				</div>
			)}
		</div>
	)
}
