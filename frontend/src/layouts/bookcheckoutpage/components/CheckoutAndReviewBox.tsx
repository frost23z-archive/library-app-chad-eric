import { useEffect, useState } from "react"
import { Link } from "react-router"
import type BookModel from "../../../models/BookModel"
import { useAuth } from "../../../services/auth/AuthContext"

export default function CheckoutAndReviewBox(props: { book: BookModel | undefined }) {
	const { currentLoansCount, isAuthenticated, checkoutBook, checkIfBookCheckedOut } = useAuth()
	const [isCheckedOut, setIsCheckedOut] = useState(false)
	const [isLoading, setIsLoading] = useState(false)
	const [checkoutError, setCheckoutError] = useState<string>("")

	// Check if book is already checked out when component mounts
	useEffect(() => {
		if (isAuthenticated && props.book?.id) {
			checkIfBookCheckedOut(props.book.id).then(setIsCheckedOut)
		}
	}, [isAuthenticated, props.book?.id, checkIfBookCheckedOut])

	const handleCheckout = async () => {
		if (!props.book?.id) return
		
		setIsLoading(true)
		setCheckoutError("")
		
		try {
			await checkoutBook(props.book.id)
			setIsCheckedOut(true)
			// You might want to refresh the book data to update available copies
			window.location.reload() // Simple refresh for now
		} catch (error: any) {
			setCheckoutError(error.message || "Checkout failed")
		} finally {
			setIsLoading(false)
		}
	}

	const renderCheckoutButton = () => {
		if (!isAuthenticated) {
			return (
				<Link
					to="/login"
					className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center block"
				>
					Sign in to Checkout
				</Link>
			)
		}

		if (isCheckedOut) {
			return (
				<button
					disabled
					className="w-full bg-gray-500 text-white font-semibold py-3 px-6 rounded-lg cursor-not-allowed"
				>
					Already Checked Out
				</button>
			)
		}

		if (currentLoansCount >= 5) {
			return (
				<button
					disabled
					className="w-full bg-red-500 text-white font-semibold py-3 px-6 rounded-lg cursor-not-allowed"
				>
					Maximum Books Checked Out
				</button>
			)
		}

		if (props.book?.copiesAvailable && props.book.copiesAvailable > 0) {
			return (
				<button
					onClick={handleCheckout}
					disabled={isLoading}
					className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
				>
					{isLoading ? "Checking out..." : "Checkout Book"}
				</button>
			)
		} else {
			return (
				<button
					disabled
					className="w-full bg-orange-500 text-white font-semibold py-3 px-6 rounded-lg cursor-not-allowed"
				>
					Join Wait List (Coming Soon)
				</button>
			)
		}
	}

	return (
		<div className="bg-white rounded-lg shadow-lg p-6 w-full h-fit sticky top-6">
			<div className="space-y-4">
				<div>
					{isAuthenticated ? (
						<p className="text-gray-700 font-medium mb-4">
							<span className="font-bold">{currentLoansCount}/5</span> books checked out
						</p>
					) : (
						<p className="text-gray-700 font-medium mb-4">
							<span className="font-bold">0/5</span> books checked out
						</p>
					)}
					<hr className="my-4 border-gray-200" />
					{props.book && props.book.copiesAvailable && props.book.copiesAvailable > 0 ? (
						<h4 className="text-2xl font-bold text-green-600 mb-4">Available</h4>
					) : (
						<h4 className="text-2xl font-bold text-red-600 mb-4">Wait List</h4>
					)}
					<div className="grid grid-cols-2 gap-4 mt-4">
						<div>
							<p className="text-gray-600">
								<span className="font-bold text-gray-900 block text-lg">
									{props.book?.copies}
								</span>
								<span className="text-sm">copies</span>
							</p>
						</div>
						<div>
							<p className="text-gray-600">
								<span className="font-bold text-gray-900 block text-lg">
									{props.book?.copiesAvailable}
								</span>
								<span className="text-sm">available</span>
							</p>
						</div>
					</div>
				</div>

				{/* Checkout Button */}
				{renderCheckoutButton()}

				{/* Error Message */}
				{checkoutError && (
					<div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded text-sm">
						{checkoutError}
					</div>
				)}

				<hr className="border-gray-200" />
				<div className="text-sm text-gray-600 space-y-2">
					<p>This number can change until placing order has been complete.</p>
					{isAuthenticated ? (
						<p>Click to checkout books and leave reviews.</p>
					) : (
						<p>Sign in to checkout books and leave reviews.</p>
					)}
				</div>
			</div>
		</div>
	)
}
