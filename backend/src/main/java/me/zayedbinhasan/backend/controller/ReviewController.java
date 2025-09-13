package me.zayedbinhasan.backend.controller;

import me.zayedbinhasan.backend.entity.Review;
import me.zayedbinhasan.backend.model.ReviewRequest;
import me.zayedbinhasan.backend.service.ReviewService;
import me.zayedbinhasan.backend.model.ReviewResponse;
import org.springframework.data.domain.Page;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("http://localhost:5173")
@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping("/secure")
    public void postReview(@RequestBody ReviewRequest reviewRequest, Authentication authentication) throws Exception {
        String userEmail = authentication.getName();
        reviewService.postReview(userEmail, reviewRequest);
    }

    @GetMapping("/list")
    public Page<ReviewResponse> getReviews(@RequestParam Long bookId,
                                           @RequestParam(defaultValue = "0") int page,
                                           @RequestParam(defaultValue = "5") int size) {
        Page<Review> reviews = reviewService.getReviewsByBook(bookId, page, size);
        return reviews.map(r -> new ReviewResponse(
                r.getId(),
                r.getUserEmail(),
                r.getDate(),
                r.getRating(),
                r.getBook() != null ? r.getBook().getId() : bookId,
                r.getReviewDescription()
        ));
    }

    @GetMapping("/secure/user")
    public Boolean userHasReviewed(@RequestParam Long bookId, Authentication authentication) {
        String userEmail = authentication.getName();
        return reviewService.userHasReviewForBook(userEmail, bookId);
    }
}
