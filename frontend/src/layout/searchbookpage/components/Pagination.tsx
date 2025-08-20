import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

interface PaginationProps {
	currentPage: number
	totalPages: number
	paginate: (pageNumber: number) => void
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, paginate }) => {
	// Optimized page number generation
	const getPageNumbers = (): number[] => {
		const pageNumbers: number[] = []
		const maxVisiblePages = 3 // Reduced for mobile

		if (totalPages <= maxVisiblePages) {
			// Show all pages if total is small
			for (let i = 1; i <= totalPages; i++) {
				pageNumbers.push(i)
			}
		} else {
			// Smart pagination logic
			const startPage = Math.max(1, currentPage - 1)
			const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

			for (let i = startPage; i <= endPage; i++) {
				pageNumbers.push(i)
			}
		}

		return pageNumbers
	}

	const pageNumbers = getPageNumbers()

	return (
		<nav className="flex justify-center mt-8 px-4" aria-label="Pagination">
			<div className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full">
				{/* First/Previous Button - Combined for mobile */}
				<button
					type="button"
					onClick={() => paginate(1)}
					disabled={currentPage === 1}
					className="hidden sm:flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
				>
					<FaChevronLeft className="w-4 h-4 mr-1" />
					<span className="hidden md:inline">First</span>
				</button>

				{/* Previous Button */}
				<button
					type="button"
					onClick={() => paginate(Math.max(1, currentPage - 1))}
					disabled={currentPage === 1}
					className="flex items-center px-2 sm:px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
				>
					<FaChevronLeft className="w-4 h-4" />
				</button>

				{/* Page Numbers */}
				<div className="flex items-center gap-1">
					{pageNumbers.map(number => (
						<button
							type="button"
							key={number}
							onClick={() => paginate(number)}
							className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 min-w-[40px] ${
								currentPage === number
									? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
									: "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 hover:text-purple-600"
							}`}
						>
							{number}
						</button>
					))}
				</div>

				{/* Next Button */}
				<button
					type="button"
					onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
					disabled={currentPage === totalPages}
					className="flex items-center px-2 sm:px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
				>
					<FaChevronRight className="w-4 h-4" />
				</button>

				{/* Last/Next Button - Combined for mobile */}
				<button
					type="button"
					onClick={() => paginate(totalPages)}
					disabled={currentPage === totalPages}
					className="hidden sm:flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
				>
					<span className="hidden md:inline">Last</span>
					<FaChevronRight className="w-4 h-4 ml-1" />
				</button>
			</div>
		</nav>
	)
}
