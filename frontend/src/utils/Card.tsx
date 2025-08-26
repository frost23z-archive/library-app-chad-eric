import type { ReactNode } from "react"

interface CardProps {
	children: ReactNode
	variant?: "default" | "hover" | "elevated"
	padding?: "sm" | "md" | "lg"
	className?: string
}

interface BookCardProps extends CardProps {
	image?: string
	title: string
	author?: string
	category?: string
	available?: boolean
	onImageError?: () => void
}

const cardVariants = {
	default: "bg-white rounded-lg shadow-md",
	hover: "bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1",
	elevated: "bg-white rounded-2xl shadow-2xl"
}

const cardPadding = {
	sm: "p-4",
	md: "p-6",
	lg: "p-8"
}

// Base Card Component
export default function Card({
	children,
	variant = "default",
	padding = "md",
	className = ""
}: CardProps) {
	return (
		<div className={`${cardVariants[variant]} ${cardPadding[padding]} ${className}`.trim()}>
			{children}
		</div>
	)
}

// Specialized Book Card Component
export function BookCard({
	children,
	image,
	title,
	author,
	category,
	available = true,
	onImageError,
	variant = "hover",
	padding = "md",
	className = ""
}: BookCardProps) {
	return (
		<Card variant={variant} padding={padding} className={className}>
			{image && (
				<div className="relative overflow-hidden rounded-xl mb-4">
					<img
						src={image}
						alt={title}
						className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
						onError={onImageError}
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
				</div>
			)}

			<div className="space-y-2">
				{author && <p className="text-sm font-medium text-purple-600">{author}</p>}
				<h3 className="text-lg font-semibold text-gray-800 line-clamp-2" title={title}>
					{title}
				</h3>
				{category && (
					<span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
						{category}
					</span>
				)}
				{available !== undefined && (
					<div
						className={`text-sm font-semibold ${available ? "text-green-600" : "text-red-600"}`}
					>
						{available ? "Available" : "Wait List"}
					</div>
				)}
			</div>

			{children}
		</Card>
	)
}

// Stats Card Component
export function StatsCard({
	value,
	label,
	color = "purple",
	className = ""
}: {
	value: string | number
	label: string
	color?: "purple" | "blue" | "green" | "yellow"
	className?: string
}) {
	const colorClasses = {
		purple: "from-purple-50 to-blue-50 border-purple-100 text-purple-600",
		blue: "from-blue-50 to-cyan-50 border-blue-100 text-blue-600",
		green: "from-green-50 to-emerald-50 border-green-100 text-green-600",
		yellow: "from-yellow-50 to-orange-50 border-yellow-100 text-yellow-600"
	}

	return (
		<div
			className={`bg-gradient-to-br ${colorClasses[color]} p-4 rounded-xl border ${className}`.trim()}
		>
			<div className="text-2xl font-bold">{value}</div>
			<div className="text-sm text-gray-600">{label}</div>
		</div>
	)
}
