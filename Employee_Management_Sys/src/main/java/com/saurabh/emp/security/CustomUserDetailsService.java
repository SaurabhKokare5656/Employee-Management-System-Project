package com.saurabh.emp.security;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

import com.saurabh.emp.entity.Entityemp;
import com.saurabh.emp.repo.Emprepo;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private Emprepo repo;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

        Optional<Entityemp> user = repo.findByEmail(email);

        if (user.isEmpty()) {
            throw new UsernameNotFoundException("User Not Found");
        }

        Entityemp emp = user.get();

        return User.withUsername(emp.getEmail())
                .password(emp.getPassword())
                .roles(emp.getRole().name())
                .build();
    }
}