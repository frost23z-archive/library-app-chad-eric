import bookImg from "./../../../Images/BooksImages/book-luv2code-1000.png"

export default function CarouselBook() {
	return (
		<div className="group">
			<div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 text-center">
				<div className="relative overflow-hidden rounded-xl mb-4">
					<img
						src={bookImg}
						width="151"
						height="233"
						alt="book"
						className="mx-auto rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
				</div>
				<h6 className="text-lg font-semibold text-gray-800 mb-2">The Great Adventure</h6>
				<p className="text-sm text-gray-600 mb-4">Mystery & Thriller</p>
				<a
					className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-md"
					href="#"
				>
					Reserve Now
				</a>
			</div>
		</div>
	)
}
