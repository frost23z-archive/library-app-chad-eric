import type { ReactNode } from "react"
import { Link } from "react-router"

interface BaseButtonProps {
	children: ReactNode
	variant?: "primary" | "secondary" | "outline"
	size?: "sm" | "md" | "lg"
	className?: string
	disabled?: boolean
}

interface ButtonProps extends BaseButtonProps {
	onClick?: () => void
	type?: "button" | "submit" | "reset"
}

interface LinkButtonProps extends BaseButtonProps {
	to: string
	external?: boolean
}

const buttonVariants = {
	primary:
		"bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700",
	secondary:
		"bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 hover:from-yellow-300 hover:to-orange-300",
	outline: "border-2 border-purple-600 text-purple-600 hover:bg-purple-50"
}

const buttonSizes = {
	sm: "px-4 py-2 text-sm",
	md: "px-6 py-3 text-base",
	lg: "px-8 py-4 text-lg"
}

const baseClasses =
	"inline-flex items-center justify-center font-semibold rounded-full transform hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"

function getButtonClasses({
	variant = "primary",
	size = "md",
	className = "",
	disabled = false
}: Omit<BaseButtonProps, "children">) {
	return `${baseClasses} ${buttonVariants[variant]} ${buttonSizes[size]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`.trim()
}

// Regular Button Component
export default function Button({
	children,
	onClick,
	type = "button",
	variant = "primary",
	size = "md",
	className = "",
	disabled = false
}: ButtonProps) {
	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled}
			className={getButtonClasses({ variant, size, className, disabled })}
		>
			{children}
		</button>
	)
}

// Link Button Component
export function LinkButton({
	children,
	to,
	external = false,
	variant = "primary",
	size = "md",
	className = ""
}: LinkButtonProps) {
	const buttonClass = getButtonClasses({ variant, size, className })

	if (external || to.startsWith("http") || to.startsWith("#")) {
		return (
			<a href={to} className={buttonClass}>
				{children}
			</a>
		)
	}

	return (
		<Link to={to} className={buttonClass}>
			{children}
		</Link>
	)
}

// Icon Button Wrapper
export function IconButton({
	children,
	icon,
	iconPosition = "left",
	...props
}: ButtonProps & {
	icon: ReactNode
	iconPosition?: "left" | "right"
}) {
	return (
		<Button {...props}>
			{iconPosition === "left" && <span className="mr-2">{icon}</span>}
			{children}
			{iconPosition === "right" && <span className="ml-2">{icon}</span>}
		</Button>
	)
}

// Link Icon Button Wrapper
export function LinkIconButton({
	children,
	icon,
	iconPosition = "left",
	...props
}: LinkButtonProps & {
	icon: ReactNode
	iconPosition?: "left" | "right"
}) {
	return (
		<LinkButton {...props}>
			{iconPosition === "left" && <span className="mr-2">{icon}</span>}
			{children}
			{iconPosition === "right" && <span className="ml-2">{icon}</span>}
		</LinkButton>
	)
}
