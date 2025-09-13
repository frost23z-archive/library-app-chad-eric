import { useEffect, useRef, useState } from "react"
import { FaChevronDown, FaSearch } from "react-icons/fa"
import { Pagination } from "../../components/Pagination"
import type BookModel from "../../models/BookModel"
import { getCategoryDisplayNames } from "../../utils/categoryUtils"
import ErrorMessage from "../../utils/ErrorMessage"
import LoadingSpinner from "../../utils/LoadingSpinner"
import { buildSearchUrl, getNoResultsTitle, getSearchResultTitle } from "../../utils/searchUtils"
import { SearchBook } from "./components/SearchBook"

export const SearchBooksPage = () => {
	const [books, setBooks] = useState<BookModel[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [httpError, setHttpError] = useState(null)
	const [searchQuery, setSearchQuery] = useState("")
	const [submittedSearchQuery, setSubmittedSearchQuery] = useState("")
	const [selectedCategory, setSelectedCategory] = useState("All")
	const [submittedCategory, setSubmittedCategory] = useState("All")
	const [isDropdownOpen, setIsDropdownOpen] = useState(false)

	// Pagination state
	const [currentPage, setCurrentPage] = useState(1)
	const [totalPages, setTotalPages] = useState(0)
	const [totalElements, setTotalElements] = useState(0)
	const booksPerPage = 5

	const categories = getCategoryDisplayNames()
	const dropdownRef = useRef<HTMLDivElement>(null)

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setIsDropdownOpen(false)
			}
		}

		document.addEventListener("mousedown", handleClickOutside)
		return () => {
			document.removeEventListener("mousedown", handleClickOutside)
		}
	}, [])

	// Handlers
	const handlePageChange = (pageNumber: number) => {
		setCurrentPage(pageNumber)
	}

	const handleSearch = () => {
		setCurrentPage(1)
		setSubmittedSearchQuery(searchQuery)
		setSubmittedCategory(selectedCategory)
	}

	const handleClearSearch = () => {
		setSearchQuery("")
		setSubmittedSearchQuery("")
		setSelectedCategory("All")
		setSubmittedCategory("All")
		setCurrentPage(1)
	}

	const handleCategorySelect = (category: string) => {
		setSelectedCategory(category)
		setIsDropdownOpen(false)
		setCurrentPage(1)
		setSubmittedCategory(category)
	}

	// Check if any filters are active
	const hasActiveFilters = searchQuery || selectedCategory !== "All"
	const hasActiveSearch = submittedSearchQuery || submittedCategory !== "All"

	useEffect(() => {
		const fetchBooks = async () => {
			try {
				setIsLoading(true)

				const url = buildSearchUrl({
					searchQuery: submittedSearchQuery,
					category: submittedCategory,
					currentPage,
					booksPerPage
				})

				console.log("Fetching from URL:", url) // Debug log

				const response = await fetch(url)

				if (!response.ok) {
					throw new Error("Something went wrong!")
				}

				const responseJson = await response.json()
				const responseData = responseJson._embedded.books

				// Get pagination info from Spring Data REST response
				const page = responseJson.page
				setTotalPages(page.totalPages)
				setTotalElements(page.totalElements)

				const loadedBooks: BookModel[] = []

				for (const key in responseData) {
					loadedBooks.push({
						id: responseData[key].id,
						title: responseData[key].title,
						author: responseData[key].author,
						description: responseData[key].description,
						copies: responseData[key].copies,
						copiesAvailable: responseData[key].copiesAvailable,
						category: responseData[key].category,
						img: responseData[key].img
					})
				}

				setBooks(loadedBooks)
				setIsLoading(false)
			} catch (error: any) {
				setIsLoading(false)
				setHttpError(error.message)
			}
		}
		fetchBooks()
		window.scrollTo(0, 0)
	}, [currentPage, booksPerPage, submittedSearchQuery, submittedCategory])

	if (isLoading) {
		return (
			<div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
				<LoadingSpinner size="lg" className="pt-32" message="Searching for books..." />
			</div>
		)
	}

	if (httpError) {
		return (
			<div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
				<div className="container mx-auto px-4 pt-32">
					<ErrorMessage message={httpError} onRetry={() => window.location.reload()} />
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
			<div className="container mx-auto px-4 py-8">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Search Books
					</h1>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto">
						Discover your next favorite book from our extensive collection
					</p>
				</div>

				{/* Search Controls */}
				<div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
					<div className="flex flex-col lg:flex-row gap-4">
						{/* Search Input */}
						<div className="flex-1">
							<div className="relative">
								<input
									type="text"
									placeholder="Search for books..."
									value={searchQuery}
									onChange={e => setSearchQuery(e.target.value)}
									onKeyDown={e => {
										if (e.key === "Enter") {
											handleSearch()
										}
									}}
									className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
								/>
								<FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
							</div>
						</div>

						{/* Category Dropdown */}
						<div className="relative lg:w-48" ref={dropdownRef}>
							<button
								onClick={() => setIsDropdownOpen(!isDropdownOpen)}
								onKeyDown={e => {
									if (e.key === "Escape") {
										setIsDropdownOpen(false)
									}
								}}
								className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200 flex items-center justify-between"
							>
								<span className="text-gray-700">{selectedCategory}</span>
								<FaChevronDown
									className={`text-gray-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
								/>
							</button>

							{isDropdownOpen && (
								<div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
									{categories.map(category => (
										<button
											key={category}
											onClick={() => handleCategorySelect(category)}
											className="w-full px-4 py-3 text-left hover:bg-purple-50 hover:text-purple-600 transition-colors first:rounded-t-xl last:rounded-b-xl"
										>
											{category}
										</button>
									))}
								</div>
							)}
						</div>

						{/* Search Button */}
						<button
							onClick={handleSearch}
							className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
						>
							Search
						</button>

						{/* Clear Button */}
						{hasActiveFilters && (
							<button
								onClick={handleClearSearch}
								className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200"
							>
								Clear
							</button>
						)}
					</div>
				</div>

				{/* Results Info */}
				<div className="mb-6">
					<h2 className="text-xl font-semibold text-gray-800 mb-2">
						{getSearchResultTitle(
							submittedSearchQuery,
							submittedCategory,
							totalElements
						)}
					</h2>
					{totalElements > 0 ? (
						<p className="text-gray-600">
							Showing {(currentPage - 1) * booksPerPage + 1} to{" "}
							{Math.min(currentPage * booksPerPage, totalElements)} of {totalElements}{" "}
							items
						</p>
					) : (
						<p className="text-gray-600">
							{hasActiveSearch
								? "No books match your search criteria"
								: "No books available"}
						</p>
					)}
				</div>

				{/* Books List */}
				{books.length > 0 ? (
					<div className="space-y-6">
						{books.map(book => (
							<SearchBook book={book} key={book.id} />
						))}
					</div>
				) : (
					<div className="text-center py-12">
						<div className="bg-gray-50 rounded-2xl p-8 max-w-2xl mx-auto">
							<div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
								<FaSearch className="w-8 h-8 text-gray-400" />
							</div>
							{hasActiveSearch ? (
								<>
									<h3 className="text-lg font-semibold text-gray-700 mb-2">
										{getNoResultsTitle(submittedSearchQuery, submittedCategory)}
									</h3>
									<p className="text-gray-500 mb-6">
										We couldn't find any books matching your criteria. Here are
										some suggestions:
									</p>
									<div className="text-left space-y-3 mb-6">
										<ul className="text-gray-600 space-y-2">
											<li>• Try different keywords or spelling</li>
											<li>• Search for the author's name instead</li>
											<li>• Use fewer or more general terms</li>
											<li>• Try a different category</li>
											<li>• Browse our full collection</li>
										</ul>
									</div>
									<div className="space-y-3">
										<button
											onClick={handleClearSearch}
											className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
										>
											Browse All Books
										</button>
										<div className="text-sm text-gray-500">
											<p>Can't find what you're looking for?</p>
											<a
												href="#"
												className="text-purple-600 hover:text-purple-800 font-medium"
											>
												Contact Library Services
											</a>
											{" for assistance or to request a book"}
										</div>
									</div>
								</>
							) : (
								<>
									<h3 className="text-lg font-semibold text-gray-700 mb-2">
										No books available
									</h3>
									<p className="text-gray-500 mb-6">
										There are currently no books in our collection. Please check
										back later.
									</p>
									<div className="text-sm text-gray-500">
										<a
											href="#"
											className="text-purple-600 hover:text-purple-800 font-medium"
										>
											Contact Library Services
										</a>
										{" for more information"}
									</div>
								</>
							)}
						</div>
					</div>
				)}

				{/* Pagination */}
				{totalPages > 1 && (
					<Pagination
						currentPage={currentPage}
						totalPages={totalPages}
						paginate={handlePageChange}
					/>
				)}
			</div>
		</div>
	)
}
