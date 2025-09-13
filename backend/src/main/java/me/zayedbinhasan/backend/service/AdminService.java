package me.zayedbinhasan.backend.service;

import me.zayedbinhasan.backend.dao.BookRepository;
import me.zayedbinhasan.backend.dao.CheckoutRepository;
import me.zayedbinhasan.backend.dao.MessageRepository;
import me.zayedbinhasan.backend.dao.UserRepository;
import me.zayedbinhasan.backend.entity.Book;
import me.zayedbinhasan.backend.entity.Message;
import me.zayedbinhasan.backend.entity.User;
import me.zayedbinhasan.backend.model.AddBookRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@Transactional
public class AdminService {

    private final BookRepository bookRepository;
    private final MessageRepository messageRepository;
    private final CheckoutRepository checkoutRepository;
    private final UserRepository userRepository;

    @Autowired
    public AdminService(BookRepository bookRepository, MessageRepository messageRepository, CheckoutRepository checkoutRepository, UserRepository userRepository) {
        this.bookRepository = bookRepository;
        this.messageRepository = messageRepository;
        this.checkoutRepository = checkoutRepository;
        this.userRepository = userRepository;
    }

    public void increaseBookQuantity(String userEmail, Long bookId) throws Exception {
        Optional<Book> book = bookRepository.findById(bookId);
        if (book.isEmpty()) {
            throw new Exception("Book not found");
        }
        book.get().setCopiesAvailable(book.get().getCopiesAvailable() + 1);
        book.get().setCopies(book.get().getCopies() + 1);
        bookRepository.save(book.get());
    }

    public void decreaseBookQuantity(String userEmail, Long bookId) throws Exception {
        Optional<Book> book = bookRepository.findById(bookId);
        if (book.isEmpty()) {
            throw new Exception("Book not found");
        }
        if (book.get().getCopiesAvailable() <= 0 || book.get().getCopies() <= 0) {
            throw new Exception("Quantity locked");
        }
        book.get().setCopiesAvailable(book.get().getCopiesAvailable() - 1);
        book.get().setCopies(book.get().getCopies() - 1);
        bookRepository.save(book.get());
    }

    public void postBook(AddBookRequest addBookRequest) {
        Book book = new Book();
        book.setTitle(addBookRequest.getTitle());
        book.setAuthor(addBookRequest.getAuthor());
        book.setDescription(addBookRequest.getDescription());
        book.setCopies(addBookRequest.getCopies());
        book.setCopiesAvailable(addBookRequest.getCopies());
        book.setCategory(addBookRequest.getCategory());
        book.setImg(addBookRequest.getImg());
        bookRepository.save(book);
    }

    public void deleteBook(String userEmail, Long bookId) throws Exception {
        Optional<Book> book = bookRepository.findById(bookId);
        if (book.isEmpty()) {
            throw new Exception("Book not found");
        }
        bookRepository.delete(book.get());
        checkoutRepository.deleteAllByBookId(bookId);
    }

    public Page<Message> findOpenMessages(Pageable pageable) {
        return messageRepository.findByClosedFalse(pageable);
    }

    public void putMessage(String userEmail, String response, Long id) throws Exception {
        Optional<Message> message = messageRepository.findById(id);
        if (message.isEmpty()) {
            throw new Exception("Message not found");
        }
        message.get().setAdminEmail(userEmail);
        message.get().setResponse(response);
        message.get().setClosed(true);
        messageRepository.save(message.get());
    }
}