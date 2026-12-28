
package com.meetingai.backend.service;

import com.meetingai.backend.entity.User;
import com.meetingai.backend.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public boolean authenticateAdmin(String email, String password) {

        return userRepository.findByEmail(email)
                .filter(user -> "ADMIN".equalsIgnoreCase(user.getRole()))
                .filter(user -> passwordEncoder.matches(
                        password,
                        user.getPassword()))
                .isPresent();
    }
}
