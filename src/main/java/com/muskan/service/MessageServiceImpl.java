package com.muskan.service;

import com.muskan.model.Chat;
import com.muskan.model.Message;
import com.muskan.model.User;
import com.muskan.repository.MessageRepository;
import com.muskan.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MessageServiceImpl implements MessageService{
    @Autowired
    private MessageRepository messageRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    public  ProjectService projectService;

    @Override
    public Message sendMessage(Long senderId, Long projectId, String content) throws Exception {
        User sender=userRepository.findById(senderId).orElseThrow(()->new  Exception("user not found with id"+senderId));
        Chat chat= projectService.getProjectById(projectId).getChat();
        Message message=new Message();
        message.setContent(content);
        message.setSender(sender);
        message.setCreatedAt(LocalDateTime.now());
        message.setChat(chat);
        Message savedMessage= messageRepository.save(message);
        chat.getMessages().add(savedMessage);
        return  savedMessage;

    }

    @Override
    public List<Message> getMessageByProjectId(Long projectId) throws Exception {
        Chat chat= projectService.getChatByProjectId(projectId);
        List<Message> findByChatOrderByCreatedAtAsc= messageRepository.findByChatIdOrderByCreatedAtAsc(chat.getId());
        return  findByChatOrderByCreatedAtAsc;
    }
}
