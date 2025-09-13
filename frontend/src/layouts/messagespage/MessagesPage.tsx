import { useState } from "react"
import { Messages } from "../../components/Messages"
import { PostNewMessage } from "../../components/PostNewMessage"
import { useAuth } from "../../services/auth/AuthContext"

export const MessagesPage = () => {
	const { user } = useAuth()
	const [activeTab, setActiveTab] = useState<"submit" | "messages">("submit")
	const [refreshMessages, setRefreshMessages] = useState(0)

	const handleMessagePosted = () => {
		setRefreshMessages(prev => prev + 1)
		setActiveTab("messages") // Switch to messages tab to see the new message
	}

	if (!user) {
		return (
			<div className="min-h-screen bg-gray-50 py-8">
				<div className="max-w-4xl mx-auto px-4">
					<div className="bg-white rounded-lg shadow-md p-8 text-center">
						<h2 className="text-2xl font-bold text-gray-900 mb-4">Access Required</h2>
						<p className="text-gray-600 mb-6">
							Please log in to access the library services and submit questions.
						</p>
						<button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
							Log In
						</button>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="max-w-6xl mx-auto px-4">
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-gray-900 mb-2">Library Services</h1>
					<p className="text-gray-600">
						Submit questions and view responses from library administrators
					</p>
				</div>

				{/* Tab Navigation */}
				<div className="bg-white rounded-lg shadow-sm mb-6">
					<div className="border-b border-gray-200">
						<nav className="flex space-x-8 px-6">
							<button
								onClick={() => setActiveTab("submit")}
								className={`py-4 px-1 border-b-2 font-medium text-sm ${
									activeTab === "submit"
										? "border-blue-500 text-blue-600"
										: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
								}`}
							>
								Submit Question
							</button>
							<button
								onClick={() => setActiveTab("messages")}
								className={`py-4 px-1 border-b-2 font-medium text-sm ${
									activeTab === "messages"
										? "border-blue-500 text-blue-600"
										: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
								}`}
							>
								Q&A Response/Pending
							</button>
						</nav>
					</div>
				</div>

				{/* Tab Content */}
				<div className="space-y-6">
					{activeTab === "submit" && (
						<PostNewMessage onMessagePosted={handleMessagePosted} />
					)}

					{activeTab === "messages" && (
						<div key={refreshMessages}>
							<Messages />
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
