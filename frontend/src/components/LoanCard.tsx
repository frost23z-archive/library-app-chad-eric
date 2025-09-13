import { useState } from "react"
import type CurrentLoanModel from "../models/LoanModel"
import { useAuth } from "../services/auth/AuthContext"
import { LoansService } from "../services/LoansService"
import NotificationModal from "./NotificationModal"

interface LoanCardProps {
	loan: CurrentLoanModel
	onLoanUpdate: () => void
}

export default function LoanCard({ loan, onLoanUpdate }: LoanCardProps) {
	const { token } = useAuth()
	const { book, daysLeft } = loan
	const [isReturning, setIsReturning] = useState(false)
	const [isRenewing, setIsRenewing] = useState(false)
	const [shouldRefreshOnClose, setShouldRefreshOnClose] = useState(false)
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

	const daysLeftColor =
		daysLeft <= 3 ? "text-red-600" : daysLeft <= 7 ? "text-orange-600" : "text-green-600"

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
		if (shouldRefreshOnClose) {
			setShouldRefreshOnClose(false)
			onLoanUpdate()
		}
	}

	const handleReturnBook = async () => {
		if (!token) return

		try {
			setIsReturning(true)
			await LoansService.returnBook(token, book.id)
			showModal(
				"Book Returned Successfully",
				`"${book.title}" has been returned to the library.\n\nThank you for returning it on time!`,
				"success"
			)
			// Set flag to refresh when modal is closed
			setShouldRefreshOnClose(true)
		} catch (error) {
			showModal(
				"Return Failed",
				error instanceof Error ? error.message : "Failed to return book. Please try again.",
				"error"
			)
		} finally {
			setIsReturning(false)
		}
	}

	const handleRenewLoan = async () => {
		if (!token) return

		try {
			setIsRenewing(true)
			await LoansService.renewLoan(token, book.id)

			// Calculate new return date (7 days from original return date)
			const currentReturnDate = new Date()
			currentReturnDate.setDate(currentReturnDate.getDate() + daysLeft + 7)
			const newReturnDate = currentReturnDate.toLocaleDateString()

			showModal(
				"Loan Renewed Successfully",
				`"${book.title}" has been renewed for 7 more days.\n\nNew return date: ${newReturnDate}\n\nYou can renew this book up to 2 times per checkout.`,
				"success"
			)
			// Set flag to refresh when modal is closed
			setShouldRefreshOnClose(true)
		} catch (error) {
			showModal(
				"Renewal Failed",
				error instanceof Error ? error.message : "Failed to renew loan. Please try again.",
				"error"
			)
		} finally {
			setIsRenewing(false)
		}
	}

	return (
		<>
			<div className="bg-white rounded-lg shadow-md p-6 transition-shadow hover:shadow-lg">
				<div className="flex flex-col md:flex-row md:items-start gap-4">
					{/* Book Image */}
					<div className="flex-shrink-0">
						<div className="w-24 h-32 bg-gray-200 rounded-md overflow-hidden">
							{book.img ? (
								<img
									src={book.img}
									alt={book.title}
									className="w-full h-full object-cover"
								/>
							) : (
								<div className="w-full h-full flex items-center justify-center text-gray-400">
									No Image
								</div>
							)}
						</div>
					</div>

					{/* Book Details */}
					<div className="flex-1 min-w-0">
						<h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
							{book.title}
						</h3>
						<p className="text-gray-600 mb-2">by {book.author}</p>

						{book.description && (
							<p className="text-gray-700 text-sm leading-relaxed line-clamp-3 mb-3">
								{book.description}
							</p>
						)}

						<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
							<span className={`font-medium ${daysLeftColor}`}>
								{daysLeft > 0 ? `${daysLeft} days left` : "Due today"}
							</span>

							<div className="flex gap-2">
								<button
									onClick={handleRenewLoan}
									disabled={isRenewing}
									className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
								>
									{isRenewing ? "Renewing..." : "Renew Loan"}
								</button>
								<button
									onClick={handleReturnBook}
									disabled={isReturning}
									className="px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
								>
									{isReturning ? "Returning..." : "Return Book"}
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>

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
