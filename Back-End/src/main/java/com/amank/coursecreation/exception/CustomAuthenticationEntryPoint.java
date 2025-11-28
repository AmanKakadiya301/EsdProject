package com.amank.coursecreation.exception;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.amank.coursecreation.dto.ErrorResponse;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.LocalDateTime;

@Component
public class CustomAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response,
            AuthenticationException authException) throws IOException, ServletException {
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        response.setContentType("application/json");

        // Use a generic message if the exception message is null or empty
        String message = (authException.getMessage() != null) ? authException.getMessage() : "Authentication failed";

        ErrorResponse errorResponse = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.UNAUTHORIZED.value(),
                "Unauthorized",
                message,
                request.getRequestURI());

        // Register the JavaTimeModule to handle LocalDateTime serialization if not
        // already registered
        // But usually Spring's ObjectMapper has it. If not, we might need to configure
        // it.
        // For safety, we'll convert LocalDateTime to string if needed, but let's trust
        // Spring's ObjectMapper first.
        // Actually, creating a new ObjectMapper() might not have the JavaTimeModule
        // registered by default.
        // Let's use toString() for timestamp to be safe or register the module.
        // Simpler: Just rely on Jackson's default behavior or inject the ObjectMapper
        // bean.

        response.getWriter()
                .write(objectMapper.registerModule(new com.fasterxml.jackson.datatype.jsr310.JavaTimeModule())
                        .writeValueAsString(errorResponse));
    }
}
