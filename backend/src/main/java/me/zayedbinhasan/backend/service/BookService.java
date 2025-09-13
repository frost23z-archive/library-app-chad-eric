package me.zayedbinhasan.backend.service;

import me.zayedbinhasan.backend.dao.BookRepository;
import me.zayedbinhasan.backend.dao.CheckoutRepository;
import me.zayedbinhasan.backend.dao.HistoryRepository;
import me.zayedbinhasan.backend.entity.Book;
import me.zayedbinhasan.backend.entity.Checkout;
import me.zayedbinhasan.backend.entity.History;
import me.zayedbinhasan.backend.model.ShelfCurrentLoansResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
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

    private final HistoryRepository historyRepository;

    @Autowired
    public BookService(BookRepository bookRepository, CheckoutRepository checkoutRepository, HistoryRepository historyRepository) {
        this.bookRepository = bookRepository;
        this.checkoutRepository = checkoutRepository;
        this.historyRepository = historyRepository;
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

    public void returnBook(String userEmail, Long bookId) throws Exception {
        Optional<Book> book = bookRepository.findById(bookId);
        Checkout validateCheckout = checkoutRepository.findByUserEmailAndBookId(userEmail, bookId);

        if (book.isEmpty() || validateCheckout == null) {
            throw new Exception("Book does not exist or not checked out by user");
        }

        book.get().setCopiesAvailable(book.get().getCopiesAvailable() + 1);
        bookRepository.save(book.get());

        // Create history record
        History history = new History();
        history.setUserEmail(userEmail);
        history.setCheckoutDate(validateCheckout.getCheckoutDate());
        history.setReturnedDate(LocalDate.now().toString());
        history.setTitle(book.get().getTitle());
        history.setAuthor(book.get().getAuthor());
        history.setDescription(book.get().getDescription());
        history.setImg(book.get().getImg());
        historyRepository.save(history);

        checkoutRepository.deleteById(validateCheckout.getId());
    }

    public void renewLoan(String userEmail, Long bookId) throws Exception {
        Checkout validateCheckout = checkoutRepository.findByUserEmailAndBookId(userEmail, bookId);

        if (validateCheckout == null) {
            throw new Exception("Book is not checked out by user");
        }

        LocalDate returnDate = LocalDate.parse(validateCheckout.getReturnDate());
        LocalDate currentDate = LocalDate.now();

        if (currentDate.isAfter(returnDate)) {
            throw new Exception("Cannot renew overdue books");
        }

        if (validateCheckout.getRenewalCount() >= 2) {
            throw new Exception("Maximum renewal limit reached (2 renewals per checkout)");
        }

        // Extend the return date by 7 days and increment renewal count
        validateCheckout.setReturnDate(returnDate.plusDays(7).toString());
        validateCheckout.setRenewalCount(validateCheckout.getRenewalCount() + 1);
        checkoutRepository.save(validateCheckout);
    }

    public Page<History> getReadingHistory(String userEmail, Pageable pageable) {
        return historyRepository.findBooksByUserEmail(userEmail, pageable);
    }
}