import { Link } from "react-router"
import type BookModel from "../../../models/BookModel"

export default function CheckoutAndReviewBox(props: { book: BookModel | undefined }) {
	return (
		<div className="bg-white rounded-lg shadow-lg p-6 w-full h-fit sticky top-6">
			<div className="space-y-4">
				<div>
					<p className="text-gray-700 font-medium mb-4">
						<span className="font-bold">0/5</span> books checked out
					</p>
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

				{/* Sign in to checkout */}
				<Link
					to="/#"
					className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center block"
				>
					Sign in to Checkout
				</Link>

				<hr className="border-gray-200" />
				<div className="text-sm text-gray-600 space-y-2">
					<p>This number can change until placing order has been complete.</p>
					<p>Sign in to checkout books and leave reviews.</p>
				</div>
			</div>
		</div>
	)
}
