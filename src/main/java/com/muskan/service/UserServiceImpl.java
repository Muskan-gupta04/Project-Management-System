package com.muskan.service;

import com.muskan.config.JwtProvider;
import com.muskan.model.User;
import com.muskan.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public User findUserProfileByJwt(String jwt) throws Exception {
        String email = JwtProvider.getEmailFromToken(jwt);
        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw new Exception("User not found with email: " + email);
        }
        return user;
    }

    @Override
    public User findUserByEmail(String email) throws Exception {
        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw new Exception("User not found with email: " + email);
        }
        return user;
    }

    @Override
    public User findUserById(Long userId) throws Exception {
        User user=userRepository.findById(userId).orElseThrow(()->new  Exception("user not found with id"+userId));
        return  user;
    }

    @Override
    public User updateUserProjectSize(User user, int number) {
        // Example logic, update based on your model
        user.setProjectSize(user.getProjectSize()+number);  // assuming your User entity has setProjectSize(int)
        return userRepository.save(user);
    }
}
