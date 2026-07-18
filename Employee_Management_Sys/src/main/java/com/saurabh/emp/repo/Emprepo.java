package com.saurabh.emp.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.saurabh.emp.entity.Entityemp;
import com.saurabh.emp.entity.Role;


public interface Emprepo extends JpaRepository<Entityemp, Integer>{
	Optional<Entityemp> findByEmail(String email);
	
	

}


