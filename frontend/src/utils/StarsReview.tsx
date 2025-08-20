import { FaRegStar, FaRegStarHalfStroke, FaStar } from "react-icons/fa6"

export default function StarsReview(props: { rating: number; size: number }) {
	let rating = props.rating
	let fullStars = 0
	let halfStars = 0
	let emptyStars = 0

	if (rating !== undefined && rating > 0 && rating <= 5) {
		for (let i = 0; i <= 4; i++) {
			if (rating >= 1) {
				fullStars = fullStars + 1
				rating = rating - 1
			} else if (rating >= 0.5) {
				halfStars = halfStars + 1
				rating = rating - 0.5
			} else {
				emptyStars = emptyStars + 1
			}
		}
	} else {
		emptyStars = 5
	}

	return (
		<div className="flex items-center gap-1">
			{/* Full Stars - Completely filled */}
			{Array.from({ length: fullStars }, (_, i) => (
				<FaStar key={`full-${i}`} size={props.size} className="text-yellow-400" />
			))}

			{/* Half Stars - Half filled with better visual */}
			{Array.from({ length: halfStars }, (_, i) => (
				<FaRegStarHalfStroke
					key={`half-${i}`}
					size={props.size}
					className="text-yellow-400"
				/>
			))}

			{/* Empty Stars - Outline only */}
			{Array.from({ length: emptyStars }, (_, i) => (
				<FaRegStar key={`empty-${i}`} size={props.size} className="text-yellow-400" />
			))}
		</div>
	)
}
