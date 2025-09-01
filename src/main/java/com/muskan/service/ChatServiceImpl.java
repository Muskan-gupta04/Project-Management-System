package com.muskan.service;

import com.muskan.model.Chat;
import com.muskan.repository.ChatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ChatServiceImpl implements  ChatService{
    @Autowired
    private ChatRepository chatRepository;
    @Override
    public Chat creatChat(Chat chat) {
        return chatRepository.save(chat);
    }
}
