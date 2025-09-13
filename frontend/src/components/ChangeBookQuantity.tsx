import { useEffect, useState } from "react"
import type BookModel from "../models/BookModel"
import { AdminService } from "../services/AdminService"
import { useAuth } from "../services/auth/AuthContext"
import NotificationModal from "./NotificationModal"

export default function ChangeBookQuantity() {
	const { token } = useAuth()
	const [books, setBooks] = useState<BookModel[]>([])
	const [filteredBooks, setFilteredBooks] = useState<BookModel[]>([])
	const [searchTerm, setSearchTerm] = useState("")
	const [isLoading, setIsLoading] = useState(true)
	const [actionLoading, setActionLoading] = useState<{
		[key: number]: "increase" | "decrease" | null
	}>({})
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
		fetchBooks()
	}, [])

	useEffect(() => {
		if (!books || !Array.isArray(books)) {
			setFilteredBooks([])
			return
		}

		const filtered = books.filter(
			book =>
				book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
				book.author?.toLowerCase().includes(searchTerm.toLowerCase())
		)
		setFilteredBooks(filtered)
	}, [books, searchTerm])

	const fetchBooks = async () => {
		try {
			const response = await fetch("http://localhost:8080/api/books?page=0&size=100")
			if (!response.ok) throw new Error("Failed to fetch books")
			const data = await response.json()
			// Ensure we always set an array
			setBooks(Array.isArray(data.content) ? data.content : [])
		} catch (error) {
			console.error("Error fetching books:", error)
			setBooks([]) // Set empty array on error
			showModal("Error", "Failed to fetch books", "error")
		} finally {
			setIsLoading(false)
		}
	}

	const handleQuantityChange = async (
		bookId: number,
		action: "increase" | "decrease",
		bookTitle: string
	) => {
		if (!token) {
			showModal("Error", "You must be logged in to perform this action", "error")
			return
		}

		try {
			setActionLoading(prev => ({ ...prev, [bookId]: action }))

			if (action === "increase") {
				await AdminService.increaseBookQuantity(token, bookId)
				showModal(
					"Quantity Increased",
					`Successfully increased quantity for "${bookTitle}"`,
					"success"
				)
			} else {
				await AdminService.decreaseBookQuantity(token, bookId)
				showModal(
					"Quantity Decreased",
					`Successfully decreased quantity for "${bookTitle}"`,
					"success"
				)
			}

			// Refresh books data
			await fetchBooks()
		} catch (error) {
			showModal(
				"Error",
				error instanceof Error ? error.message : `Failed to ${action} book quantity`,
				"error"
			)
		} finally {
			setActionLoading(prev => ({ ...prev, [bookId]: null }))
		}
	}

	const handleDeleteBook = async (bookId: number, bookTitle: string) => {
		if (!token) {
			showModal("Error", "You must be logged in to perform this action", "error")
			return
		}

		if (
			!confirm(
				`Are you sure you want to delete "${bookTitle}"? This action cannot be undone.`
			)
		) {
			return
		}

		try {
			setActionLoading(prev => ({ ...prev, [bookId]: "decrease" })) // Reuse loading state
			await AdminService.deleteBook(token, bookId)
			showModal(
				"Book Deleted",
				`Successfully deleted "${bookTitle}" from the library`,
				"success"
			)
			// Refresh books data
			await fetchBooks()
		} catch (error) {
			showModal(
				"Error",
				error instanceof Error ? error.message : "Failed to delete book",
				"error"
			)
		} finally {
			setActionLoading(prev => ({ ...prev, [bookId]: null }))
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
				<h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Book Quantities</h2>

				{/* Search */}
				<div className="mb-6">
					<input
						type="text"
						placeholder="Search books by title or author..."
						value={searchTerm}
						onChange={e => setSearchTerm(e.target.value)}
						className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
					/>
				</div>

				{/* Books Grid */}
				{filteredBooks.length > 0 ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{filteredBooks.map(book => (
							<div key={book.id} className="bg-white rounded-lg shadow-md p-6">
								<div className="flex items-start gap-4">
									<div className="flex-shrink-0">
										<div className="w-16 h-20 bg-gray-200 rounded overflow-hidden">
											{book.img ? (
												<img
													src={book.img}
													alt={book.title}
													className="w-full h-full object-cover"
												/>
											) : (
												<div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
													No Image
												</div>
											)}
										</div>
									</div>

									<div className="flex-1 min-w-0">
										<h3 className="font-semibold text-gray-900 text-sm mb-1 truncate">
											{book.title}
										</h3>
										<p className="text-gray-600 text-sm mb-2">
											by {book.author || "Unknown"}
										</p>
										<p className="text-sm text-gray-700 mb-3">
											<span className="font-medium">Copies:</span>{" "}
											{book.copies || 0} |
											<span className="font-medium"> Available:</span>{" "}
											{book.copiesAvailable || 0}
										</p>

										<div className="flex flex-col gap-2">
											<div className="flex gap-2">
												<button
													onClick={() =>
														handleQuantityChange(
															book.id,
															"increase",
															book.title
														)
													}
													disabled={actionLoading[book.id] === "increase"}
													className="flex-1 px-3 py-1 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700 disabled:bg-green-400 disabled:cursor-not-allowed transition-colors"
												>
													{actionLoading[book.id] === "increase"
														? "..."
														: "+1"}
												</button>
												<button
													onClick={() =>
														handleQuantityChange(
															book.id,
															"decrease",
															book.title
														)
													}
													disabled={
														actionLoading[book.id] === "decrease" ||
														(book.copies || 0) <= 0
													}
													className="flex-1 px-3 py-1 bg-yellow-600 text-white text-sm font-medium rounded hover:bg-yellow-700 disabled:bg-yellow-400 disabled:cursor-not-allowed transition-colors"
												>
													{actionLoading[book.id] === "decrease"
														? "..."
														: "-1"}
												</button>
											</div>
											<button
												onClick={() =>
													handleDeleteBook(book.id, book.title)
												}
												disabled={actionLoading[book.id] !== null}
												className="w-full px-3 py-1 bg-red-600 text-white text-sm font-medium rounded hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed transition-colors"
											>
												Delete Book
											</button>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				) : (
					<div className="text-center py-12">
						<p className="text-gray-600">No books found matching your search.</p>
					</div>
				)}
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
