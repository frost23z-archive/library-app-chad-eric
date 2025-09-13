package me.zayedbinhasan.backend.service;

import me.zayedbinhasan.backend.dao.BookRepository;
import me.zayedbinhasan.backend.dao.CheckoutRepository;
import me.zayedbinhasan.backend.entity.Book;
import me.zayedbinhasan.backend.entity.Checkout;
import me.zayedbinhasan.backend.model.ShelfCurrentLoansResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class BookService {

    private final BookRepository bookRepository;

    private final CheckoutRepository checkoutRepository;

    @Autowired
    public BookService(BookRepository bookRepository, CheckoutRepository checkoutRepository) {
        this.bookRepository = bookRepository;
        this.checkoutRepository = checkoutRepository;
    }

    public Book checkoutBook(String userEmail, Long bookId) throws Exception {

        Optional<Book> book = bookRepository.findById(bookId);

        Checkout validateCheckout = checkoutRepository.findByUserEmailAndBookId(userEmail, bookId);

        if (book.isEmpty() || validateCheckout != null || book.get().getCopiesAvailable() <= 0) {
            throw new Exception("Book doesn't exist or already checked out by user");
        }

        int currentLoansCount = checkoutRepository.findBooksByUserEmail(userEmail).size();
        if (currentLoansCount >= 5) {
            throw new Exception("User has reached the maximum limit of 5 books checked out");
        }

        book.get().setCopiesAvailable(book.get().getCopiesAvailable() - 1);
        bookRepository.save(book.get());

        Checkout checkout = new Checkout(userEmail,
                LocalDate.now().plusDays(7).toString(),
                book.get());

        checkoutRepository.save(checkout);

        return book.get();
    }

    public Boolean checkoutBookByUser(String userEmail, Long bookId) {
        Checkout validateCheckout = checkoutRepository.findByUserEmailAndBookId(userEmail, bookId);
        return validateCheckout != null;
    }

    public int currentLoansCount(String userEmail) {
        return checkoutRepository.findBooksByUserEmail(userEmail).size();
    }

    public List<ShelfCurrentLoansResponse> currentLoans(String userEmail) throws Exception {
        List<ShelfCurrentLoansResponse> shelfCurrentLoansResponses = new ArrayList<>();
        List<Checkout> checkoutList = checkoutRepository.findBooksByUserEmail(userEmail);

        List<Long> bookIds = new ArrayList<>();
        for (Checkout checkout : checkoutList) {
            bookIds.add(checkout.getBook().getId());
        }
        
        List<Book> books = bookRepository.findAllByBookIds(bookIds);

        for (Checkout checkout : checkoutList) {
            Optional<Book> book = books.stream()
                    .filter(b -> b.getId().equals(checkout.getBook().getId()))
                    .findFirst();
            
            if (book.isPresent()) {
                // Calculate days left until return date
                LocalDate returnDate = LocalDate.parse(checkout.getReturnDate());
                LocalDate currentDate = LocalDate.now();
                int daysLeft = (int) currentDate.until(returnDate).getDays();
                
                shelfCurrentLoansResponses.add(new ShelfCurrentLoansResponse(book.get(), daysLeft));
            }
        }
        
        return shelfCurrentLoansResponses;
    }
}