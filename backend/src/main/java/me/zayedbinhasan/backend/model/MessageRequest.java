package me.zayedbinhasan.backend.model;

import lombok.Data;

@Data
public class MessageRequest {
    private String title;
    private String question;
}