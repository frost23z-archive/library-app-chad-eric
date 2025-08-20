import { Link } from "react-router"
import bookImg from "../../../Images/BooksImages/new-book-0.png"
import type BookModel from "../../../models/BookModel"
import { getCategoryDisplayName } from "../../../utils/categoryUtils"

export const SearchBook: React.FC<{ book: BookModel }> = ({ book }) => {
	const displayImage = book.img || bookImg

	return (
		<div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6">
			<div className="flex flex-col lg:flex-row gap-6">
				{/* Book Image */}
				<div className="flex-shrink-0">
					<div className="w-32 h-48 mx-auto lg:mx-0 relative overflow-hidden rounded-xl">
						<img
							src={displayImage}
							alt={book.title}
							className="w-full h-full object-cover shadow-md hover:scale-105 transition-transform duration-300"
							onError={e => {
								const target = e.target as HTMLImageElement
								if (target.src !== bookImg) {
									target.src = bookImg
								}
							}}
						/>
					</div>
				</div>

				{/* Book Details */}
				<div className="flex-1 flex flex-col justify-between">
					<div>
						<h3 className="text-sm font-medium text-purple-600 mb-1">{book.author}</h3>
						<h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
							{book.title}
						</h2>
						<p className="text-gray-600 leading-relaxed line-clamp-3">
							{book.description}
						</p>
					</div>

					{/* Book Info */}
					<div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
						<span className="flex items-center">
							<span className="font-medium">Category:</span>
							<span className="ml-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
								{getCategoryDisplayName(book.category || "")}
							</span>
						</span>
						<span className="flex items-center">
							<span className="font-medium">Available:</span>
							<span className="ml-1 text-green-600 font-semibold">
								{book.copiesAvailable}/{book.copies}
							</span>
						</span>
					</div>
				</div>

				{/* Action Button */}
				<div className="flex-shrink-0 flex items-center justify-center lg:justify-end">
					<Link
						to={`/checkout/${book.id}`}
						className="w-full lg:w-auto px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg text-center"
					>
						View Details
					</Link>
				</div>
			</div>
		</div>
	)
}
