package me.zayedbinhasan.backend.service;

import me.zayedbinhasan.backend.dao.MessageRepository;
import me.zayedbinhasan.backend.entity.Message;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class MessageService {

    private final MessageRepository messageRepository;

    @Autowired
    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public void postMessage(String userEmail, String title, String question) {
        Message message = new Message();
        message.setUserEmail(userEmail);
        message.setTitle(title);
        message.setQuestion(question);
        message.setClosed(false);
        messageRepository.save(message);
    }

    public Page<Message> findMessagesByUserEmail(String userEmail, Pageable pageable) {
        return messageRepository.findByUserEmail(userEmail, pageable);
    }
}