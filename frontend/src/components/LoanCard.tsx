import type CurrentLoanModel from "../models/LoanModel"

interface LoanCardProps {
	loan: CurrentLoanModel
}

export default function LoanCard({ loan }: LoanCardProps) {
	const { book, daysLeft } = loan

	const daysLeftColor = daysLeft <= 3 ? "text-red-600" : daysLeft <= 7 ? "text-orange-600" : "text-green-600"

	return (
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
							<button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
								Renew Loan
							</button>
							<button className="px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors">
								Return Book
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}