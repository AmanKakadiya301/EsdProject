package com.amank.coursecreation.config;

import com.amank.coursecreation.helper.EmployeeDetailsService;
import com.amank.coursecreation.helper.JWTHelper;
import java.io.IOException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    JWTHelper jwtHelper;

    @Autowired
    ApplicationContext context;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        String authHeader = request.getHeader("Authorization");
        String username = null;
        String token = null;

        System.out.println("JwtFilter: Processing request " + request.getRequestURI());

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            token = authHeader.substring(7);
            System.out.println("JwtFilter: Extracted token: " + token);
            try {
                username = jwtHelper.extractUsername(token);
                System.out.println("JwtFilter: Extracted username: " + username);
            } catch (Exception e) {
                System.out.println("JwtFilter: Error extracting username: " + e.getMessage());
            }
        } else {
            System.out.println("JwtFilter: No valid Auth header found. Header: " + authHeader);
        }

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            UserDetails userDetails = context.getBean(EmployeeDetailsService.class).loadUserByUsername(username);
            if (jwtHelper.validateToken(token, userDetails)) {
                System.out.println("JwtFilter: Token valid for user: " + username);
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(userDetails,
                        null, userDetails.getAuthorities());
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            } else {
                System.out.println("JwtFilter: Token INVALID for user: " + username);
            }
        }

        filterChain.doFilter(request, response);
    }
}