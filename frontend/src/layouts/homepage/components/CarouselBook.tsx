import { Link } from "react-router"
import bookImg from "../../../assets/images/BooksImages/new-book-0.png"
import type BookModel from "../../../models/BookModel"

interface CarouselBookProps {
	book?: BookModel
}

export default function CarouselBook({ book }: CarouselBookProps) {
	// Handle complete data URL from database (Option 1: stored as TEXT)
	const displayImage = book?.img || bookImg
	const displayTitle = book?.title || "Loading..."
	const displayCategory = book?.category || "Loading..."

	return (
		<div className="group">
			<div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 text-center">
				<div className="relative overflow-hidden rounded-xl mb-4">
					<img
						src={displayImage}
						width="151"
						height="233"
						alt={displayTitle}
						className="mx-auto rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300"
						onError={e => {
							const target = e.target as HTMLImageElement
							// If Base64 image fails, fallback to default image
							if (target.src !== bookImg) {
								target.src = bookImg
							}
						}}
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
				</div>
				<h6
					className="text-lg font-semibold text-gray-800 mb-2 truncate"
					title={displayTitle}
				>
					{displayTitle}
				</h6>
				<p className="text-sm text-gray-600 mb-4">{displayCategory}</p>
				{book?.id ? (
					<Link
						to={`/checkout/${book.id}`}
						className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-md"
					>
						Reserve Now
					</Link>
				) : (
					<div className="inline-flex items-center justify-center w-full px-6 py-3 bg-gray-300 text-gray-500 font-medium rounded-full cursor-not-allowed">
						Loading...
					</div>
				)}
			</div>
		</div>
	)
}
