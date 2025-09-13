import { useState } from "react"
import { useAuth } from "../services/auth/AuthContext"
import { MessageService } from "../services/MessageService"

interface PostNewMessageProps {
	onMessagePosted: () => void
}

export const PostNewMessage = ({ onMessagePosted }: PostNewMessageProps) => {
	const { token } = useAuth()
	const [title, setTitle] = useState("")
	const [question, setQuestion] = useState("")
	const [displayWarning, setDisplayWarning] = useState(false)
	const [displaySuccess, setDisplaySuccess] = useState(false)
	const [isSubmitting, setIsSubmitting] = useState(false)

	const submitNewQuestion = async () => {
		if (!token) return

		if (title.trim() === "" || question.trim() === "") {
			setDisplayWarning(true)
			setDisplaySuccess(false)
			return
		}

		try {
			setIsSubmitting(true)
			setDisplayWarning(false)
			setDisplaySuccess(false)

			await MessageService.postMessage(token, title, question)

			setTitle("")
			setQuestion("")
			setDisplaySuccess(true)
			onMessagePosted()

			setTimeout(() => {
				setDisplaySuccess(false)
			}, 3000)
		} catch (error) {
			console.error("Error submitting message:", error)
			setDisplayWarning(true)
			setDisplaySuccess(false)
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<div className="bg-white rounded-lg shadow-md overflow-hidden">
			{displaySuccess && (
				<div className="bg-green-50 border border-green-200 p-4">
					<p className="text-green-800">Question added successfully</p>
				</div>
			)}

			<div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
				<h3 className="text-lg font-medium text-gray-900">
					Ask a Question to Library Admin
				</h3>
			</div>

			<div className="p-6">
				{displayWarning && (
					<div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
						<p className="text-red-800">All fields must be filled out</p>
					</div>
				)}

				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Title
						</label>
						<input
							type="text"
							className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							placeholder="Enter title..."
							onChange={e => setTitle(e.target.value)}
							value={title}
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Question
						</label>
						<textarea
							className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							rows={4}
							placeholder="Enter your question..."
							onChange={e => setQuestion(e.target.value)}
							value={question}
						/>
					</div>

					<div>
						<button
							type="button"
							onClick={submitNewQuestion}
							disabled={isSubmitting}
							className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
						>
							{isSubmitting ? "Submitting..." : "Submit Question"}
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}
