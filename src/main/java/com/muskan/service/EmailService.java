package com.muskan.service;

import jakarta.mail.MessagingException;

public interface EmailService {
    void sendEmailWithEmail(String userEmail, String link) throws MessagingException;
}
