import { useState } from "react"
import { type AddBookRequest, AdminService } from "../services/AdminService"
import { useAuth } from "../services/auth/AuthContext"
import NotificationModal from "./NotificationModal"

export default function AddNewBook() {
	const { token } = useAuth()
	const [isLoading, setIsLoading] = useState(false)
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

	const [bookData, setBookData] = useState<AddBookRequest>({
		title: "",
		author: "",
		description: "",
		copies: 0,
		category: "",
		img: ""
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

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()

		if (!token) {
			showModal("Error", "You must be logged in to add books", "error")
			return
		}

		// Validation
		if (
			!bookData.title ||
			!bookData.author ||
			!bookData.description ||
			bookData.copies <= 0 ||
			!bookData.category
		) {
			showModal(
				"Validation Error",
				"All fields are required and copies must be greater than 0",
				"error"
			)
			return
		}

		try {
			setIsLoading(true)
			await AdminService.addBook(token, bookData)
			showModal(
				"Book Added Successfully",
				`"${bookData.title}" by ${bookData.author} has been added to the library with ${bookData.copies} copies.`,
				"success"
			)
			// Reset form
			setBookData({
				title: "",
				author: "",
				description: "",
				copies: 0,
				category: "",
				img: ""
			})
		} catch (error) {
			showModal(
				"Error Adding Book",
				error instanceof Error ? error.message : "Failed to add book. Please try again.",
				"error"
			)
		} finally {
			setIsLoading(false)
		}
	}

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
	) => {
		const { name, value } = e.target
		setBookData(prev => ({
			...prev,
			[name]: name === "copies" ? Number(value) : value
		}))
	}

	return (
		<>
			<div className="max-w-2xl mx-auto p-6">
				<h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Book</h2>

				<form onSubmit={handleSubmit} className="space-y-6">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label
								htmlFor="title"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Book Title *
							</label>
							<input
								type="text"
								id="title"
								name="title"
								value={bookData.title}
								onChange={handleInputChange}
								className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Enter book title"
								required
							/>
						</div>

						<div>
							<label
								htmlFor="author"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Author *
							</label>
							<input
								type="text"
								id="author"
								name="author"
								value={bookData.author}
								onChange={handleInputChange}
								className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Enter author name"
								required
							/>
						</div>
					</div>

					<div>
						<label
							htmlFor="description"
							className="block text-sm font-medium text-gray-700 mb-2"
						>
							Description *
						</label>
						<textarea
							id="description"
							name="description"
							value={bookData.description}
							onChange={handleInputChange}
							rows={4}
							className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							placeholder="Enter book description"
							required
						/>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label
								htmlFor="copies"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Number of Copies *
							</label>
							<input
								type="number"
								id="copies"
								name="copies"
								value={bookData.copies || ""}
								onChange={handleInputChange}
								min="1"
								className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Enter number of copies"
								required
							/>
						</div>

						<div>
							<label
								htmlFor="category"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Category *
							</label>
							<select
								id="category"
								name="category"
								value={bookData.category}
								onChange={handleInputChange}
								className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								required
							>
								<option value="">Select a category</option>
								<option value="Fiction">Fiction</option>
								<option value="Non-Fiction">Non-Fiction</option>
								<option value="Science">Science</option>
								<option value="Technology">Technology</option>
								<option value="History">History</option>
								<option value="Biography">Biography</option>
								<option value="Children">Children</option>
								<option value="Mystery">Mystery</option>
								<option value="Romance">Romance</option>
								<option value="Fantasy">Fantasy</option>
							</select>
						</div>
					</div>

					<div>
						<label
							htmlFor="img"
							className="block text-sm font-medium text-gray-700 mb-2"
						>
							Image URL (Optional)
						</label>
						<input
							type="url"
							id="img"
							name="img"
							value={bookData.img}
							onChange={handleInputChange}
							className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							placeholder="Enter image URL"
						/>
					</div>

					<div className="flex justify-end">
						<button
							type="submit"
							disabled={isLoading}
							className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
						>
							{isLoading ? "Adding Book..." : "Add Book"}
						</button>
					</div>
				</form>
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
