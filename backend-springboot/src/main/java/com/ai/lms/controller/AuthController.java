package com.ai.lms.controller;

import com.ai.lms.dto.JwtAuthenticationResponse;
import com.ai.lms.dto.LoginRequest;
import com.ai.lms.dto.SignUpRequest;
import com.ai.lms.model.User;
import com.ai.lms.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;

import java.net.URI;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        String token = authService.authenticateUser(loginRequest);
        return ResponseEntity.ok(new JwtAuthenticationResponse(token));
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignUpRequest signUpRequest) {
        User result = authService.registerUser(signUpRequest);
        return ResponseEntity.created(URI.create("/api/users/" + result.getId())).body("User registered successfully");
    }

    @PostMapping("/promote/{username}")
    public ResponseEntity<?> promoteUser(@PathVariable String username) {
        authService.promoteToInstructor(username);
        return ResponseEntity.ok("User " + username + " promoted to INSTRUCTOR");
    }
}
