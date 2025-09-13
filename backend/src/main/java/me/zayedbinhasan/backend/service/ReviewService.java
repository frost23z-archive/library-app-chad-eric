package me.zayedbinhasan.backend.service;

import me.zayedbinhasan.backend.dao.BookRepository;
import me.zayedbinhasan.backend.dao.ReviewRepository;
import me.zayedbinhasan.backend.entity.Review;
import me.zayedbinhasan.backend.model.ReviewRequest;
import me.zayedbinhasan.backend.entity.Book;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

@Service
@Transactional
public class ReviewService {
    private BookRepository  bookRepository;
    private final ReviewRepository reviewRepository;

    public ReviewService(BookRepository bookRepository, ReviewRepository reviewRepository) {
        this.bookRepository = bookRepository;
        this.reviewRepository = reviewRepository;
    }

    public void postReview(String userEmail, ReviewRequest reviewRequest) throws Exception {
        Review validatedReview = reviewRepository.findByUserEmailAndBookId(userEmail, reviewRequest.getBookId());
        if (validatedReview != null) {
            throw new Exception("Review already exists");
        }

        Book book = bookRepository.findById(reviewRequest.getBookId())
                .orElseThrow(() -> new Exception("Book not found"));

        Review newReview = new Review();
        newReview.setBook(book);
        newReview.setRating(BigDecimal.valueOf(reviewRequest.getRating()));
        newReview.setUserEmail(userEmail);
        reviewRequest.getReviewDescription().ifPresent(newReview::setReviewDescription);
        newReview.setDate(LocalDate.now().toString());
        reviewRepository.save(newReview);
    }

    public Page<Review> getReviewsByBook(Long bookId, int page, int size) {
        return reviewRepository.findByBookId(bookId, PageRequest.of(page, size));
    }

    public boolean userHasReviewForBook(String userEmail, Long bookId) {
        return reviewRepository.findByUserEmailAndBookId(userEmail, bookId) != null;
    }
}
