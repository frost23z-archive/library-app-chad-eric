import { useState, useEffect } from "react"
import { useAuth } from "../../services/auth/AuthContext"
import { LoansService } from "../../services/LoansService"
import LoanCard from "../../components/LoanCard"
import type CurrentLoanModel from "../../models/LoanModel"

export const ShelfPage = () => {
	const { user, token } = useAuth()
	const [activeTab, setActiveTab] = useState<"loans" | "history">("loans")
	const [currentLoans, setCurrentLoans] = useState<CurrentLoanModel[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		if (!user || !token) {
			setIsLoading(false)
			return
		}

		const fetchCurrentLoans = async () => {
			try {
				setIsLoading(true)
				const loans = await LoansService.getCurrentLoans(token)
				setCurrentLoans(loans)
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to fetch loans")
			} finally {
				setIsLoading(false)
			}
		}

		fetchCurrentLoans()
	}, [user, token])

	if (!user) {
		return (
			<div className="min-h-screen bg-gray-50 py-8">
				<div className="max-w-4xl mx-auto px-4">
					<div className="bg-white rounded-lg shadow-md p-8 text-center">
						<h2 className="text-2xl font-bold text-gray-900 mb-4">
							Access Required
						</h2>
						<p className="text-gray-600 mb-6">
							Please log in to view your book loans and reading history.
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
					<h1 className="text-3xl font-bold text-gray-900 mb-2">My Shelf</h1>
					<p className="text-gray-600">Manage your current loans and view your reading history</p>
				</div>

				{/* Tab Navigation */}
				<div className="bg-white rounded-lg shadow-sm mb-6">
					<div className="border-b border-gray-200">
						<nav className="flex space-x-8 px-6">
							<button
								onClick={() => setActiveTab("loans")}
								className={`py-4 px-1 border-b-2 font-medium text-sm ${
									activeTab === "loans"
										? "border-blue-500 text-blue-600"
										: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
								}`}
							>
								Current Loans
								{currentLoans.length > 0 && (
									<span className="ml-2 bg-blue-100 text-blue-600 py-0.5 px-2 rounded-full text-xs">
										{currentLoans.length}
									</span>
								)}
							</button>
							<button
								onClick={() => setActiveTab("history")}
								className={`py-4 px-1 border-b-2 font-medium text-sm ${
									activeTab === "history"
										? "border-blue-500 text-blue-600"
										: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
								}`}
							>
								Reading History
							</button>
						</nav>
					</div>
				</div>

				{/* Tab Content */}
				<div className="space-y-6">
					{activeTab === "loans" && (
						<div>
							{isLoading ? (
								<div className="flex justify-center py-12">
									<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
								</div>
							) : error ? (
								<div className="bg-red-50 border border-red-200 rounded-md p-4">
									<p className="text-red-800">{error}</p>
								</div>
							) : currentLoans.length > 0 ? (
								<div className="space-y-4">
									{currentLoans.map((loan) => (
										<LoanCard key={loan.book.id} loan={loan} />
									))}
								</div>
							) : (
								<div className="bg-white rounded-lg shadow-md p-8 text-center">
									<div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
										<svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
										</svg>
									</div>
									<h3 className="text-lg font-medium text-gray-900 mb-2">No Current Loans</h3>
									<p className="text-gray-600 mb-6">
										You don't have any books checked out right now. Browse our collection to find your next great read!
									</p>
									<a
										href="/search"
										className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
									>
										Browse Books
									</a>
								</div>
							)}
						</div>
					)}

					{activeTab === "history" && (
						<div className="bg-white rounded-lg shadow-md p-8 text-center">
							<h3 className="text-lg font-medium text-gray-900 mb-2">Reading History</h3>
							<p className="text-gray-600">
								Reading history feature coming soon! Keep track of all the books you've read.
							</p>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}