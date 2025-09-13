import { useState } from "react"
import AddNewBook from "../../components/AddNewBook"
import AdminMessages from "../../components/AdminMessages"
import ChangeBookQuantity from "../../components/ChangeBookQuantity"
import { useAuth } from "../../services/auth/AuthContext"

export default function ManageLibraryPage() {
	const { isAuthenticated, user, isAdmin } = useAuth()
	const [activeTab, setActiveTab] = useState<"addBook" | "changeQuantity" | "messages">("addBook")

	if (!isAuthenticated) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
					<p className="text-gray-600">Please log in to access the admin panel.</p>
				</div>
			</div>
		)
	}

	if (!isAdmin()) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold text-gray-900 mb-4">Admin Access Required</h1>
					<p className="text-gray-600">You do not have permission to access this page.</p>
					<p className="text-sm text-gray-500 mt-2">
						Current role: {user?.role || "USER"}
					</p>
				</div>
			</div>
		)
	}

	const tabs = [
		{ id: "addBook", label: "Add New Book", icon: "📚" },
		{ id: "changeQuantity", label: "Manage Inventory", icon: "📊" },
		{ id: "messages", label: "User Messages", icon: "💬" }
	] as const

	const renderActiveComponent = () => {
		switch (activeTab) {
			case "addBook":
				return <AddNewBook />
			case "changeQuantity":
				return <ChangeBookQuantity />
			case "messages":
				return <AdminMessages />
			default:
				return <AddNewBook />
		}
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<div className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="py-6">
						<h1 className="text-3xl font-bold text-gray-900">Library Administration</h1>
						<p className="mt-2 text-gray-600">
							Manage books, inventory, and user communications
						</p>
					</div>
				</div>
			</div>

			{/* Tab Navigation */}
			<div className="bg-white shadow-sm">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<nav className="flex space-x-8" aria-label="Tabs">
						{tabs.map(tab => (
							<button
								key={tab.id}
								onClick={() => setActiveTab(tab.id)}
								className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
									activeTab === tab.id
										? "border-blue-500 text-blue-600"
										: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
								} transition-colors`}
							>
								<span className="mr-2">{tab.icon}</span>
								{tab.label}
							</button>
						))}
					</nav>
				</div>
			</div>

			{/* Tab Content */}
			<div className="py-8">{renderActiveComponent()}</div>
		</div>
	)
}
