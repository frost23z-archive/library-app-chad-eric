import type BookModel from "./BookModel"

export default class CurrentLoanModel {
	book: BookModel
	daysLeft: number

	constructor(book: BookModel, daysLeft: number) {
		this.book = book
		this.daysLeft = daysLeft
	}
}
