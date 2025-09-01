package com.muskan.controller;

import com.muskan.dto.MessageRequest;
import com.muskan.model.Chat;
import com.muskan.model.Message;
import com.muskan.model.User;
import com.muskan.service.MessageService;
import com.muskan.service.ProjectService;
import com.muskan.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {
    @Autowired
    private ProjectService projectService;
    @Autowired
    private MessageService messageService;
    @Autowired
    private UserService userService;

    @PostMapping("/send")
    public ResponseEntity<Message> sendMessage(@RequestBody MessageRequest req) throws Exception {
        User user= userService.findUserById(req.getSenderId());
        Chat chat=projectService.getProjectById(req.getProjectId()).getChat();
        if(chat==null){
            throw new Exception("chat not found");
        }
        Message sentMessage=messageService.sendMessage(req.getSenderId(), req.getProjectId(), req.getContent());
        return  ResponseEntity.ok(sentMessage);
    }

    @GetMapping("/chat/{projectId}")
    public ResponseEntity<List<Message>> getMessageByChatId(@PathVariable Long projectId) throws Exception {
        List<Message> messages=messageService.getMessageByProjectId(projectId);
        return  ResponseEntity.ok(messages);
    }
}
