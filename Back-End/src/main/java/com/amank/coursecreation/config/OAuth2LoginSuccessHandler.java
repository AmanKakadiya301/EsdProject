package com.amank.coursecreation.config;

import com.amank.coursecreation.helper.JWTHelper;
import com.amank.coursecreation.service.EmployeeService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class OAuth2LoginSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    @Autowired
    private JWTHelper jwtHelper;

    @Autowired
    @Lazy
    private EmployeeService employeeService;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
            Authentication authentication) throws IOException, ServletException {

        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");

        // Find or create employee
        employeeService.findOrCreateEmployeeByEmail(email);

        // Generate JWT token
        String token = jwtHelper.generateToken(email);

        // Redirect to frontend with token
        String redirectUrl = "http://localhost:5174/courses?token=" + token;
        getRedirectStrategy().sendRedirect(request, response, redirectUrl);
    }
}
