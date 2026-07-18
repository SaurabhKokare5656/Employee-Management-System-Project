package com.saurabh.emp.security;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(
    		
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain)
            throws ServletException, IOException {
    	
    	System.out.println("URI = " + request.getRequestURI());
    	System.out.println("Authorization = " + request.getHeader("Authorization"));

    	System.out.println("===== JWT FILTER =====");
    	System.out.println(request.getRequestURI());
    	
        String authHeader = request.getHeader("Authorization");

        String token = null;
        String email = null;

        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            token = authHeader.substring(7);

            System.out.println("Token : " + token);

            email = jwtUtil.extractEmail(token);

            System.out.println("Email : " + email);

            System.out.println("Role : " + jwtUtil.extractRole(token));
        }

        if (email != null &&
                SecurityContextHolder.getContext().getAuthentication() == null) {

        	UserDetails userDetails =
        	        userDetailsService.loadUserByUsername(email);

        	if (jwtUtil.validateToken(token)) {

        	    String role = jwtUtil.extractRole(token);

        	    UsernamePasswordAuthenticationToken authentication =
        	            new UsernamePasswordAuthenticationToken(
        	                    userDetails,
        	                    null,
        	                    java.util.List.of(
        	                        new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_" + role)
        	                    )
        	            );

        	    authentication.setDetails(
        	            new WebAuthenticationDetailsSource().buildDetails(request));

        	    SecurityContextHolder.getContext().setAuthentication(authentication);
        	}
        }

        filterChain.doFilter(request, response);
    }
}