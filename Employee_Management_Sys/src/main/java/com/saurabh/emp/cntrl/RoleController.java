package com.saurabh.emp.cntrl;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RoleController {

    @GetMapping("/admin/home")
    public String adminHome() {
        return "Welcome Admin";
    }

    @GetMapping("/employee/home")
    public String employeeHome() {
        return "Welcome Employee";
    }
    
    @GetMapping("/test")
    public String test() {
        return "JWT Working";
    }
}