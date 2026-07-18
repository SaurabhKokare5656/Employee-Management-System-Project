package com.saurabh.emp.cntrl;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import com.saurabh.emp.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import com.saurabh.emp.entity.Entityemp;
import com.saurabh.emp.entity.Role;
import com.saurabh.emp.repo.Emprepo;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // React URL
public class Empcntrl {

    @Autowired
    private Emprepo repo;
    
    @Autowired
    private BCryptPasswordEncoder encoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    JdbcTemplate jdbcTemplate;

    @GetMapping("/stud")
    public List<Entityemp> allStud() {
        return repo.findAll();
    }

    //signup
    @PostMapping("/save")
    public String signup(@RequestBody Entityemp emp) {

        Optional<Entityemp> user = repo.findByEmail(emp.getEmail());

        if(user.isPresent()){
            return "Email Already Exists";
        }

        emp.setPassword(encoder.encode(emp.getPassword()));

        repo.save(emp);

        return "Registration Successful";
    }
    
    
    @PostMapping("/login")
    public String login(@RequestBody Entityemp emp){

        Optional<Entityemp> user = repo.findByEmail(emp.getEmail());

        if(user.isEmpty()){
            return "User Not Found";
        }

        Entityemp dbUser=user.get();

        if(!encoder.matches(emp.getPassword(), dbUser.getPassword())){
            return "Invalid Password";
        }

        return jwtUtil.generateToken(
                dbUser.getId(),
                dbUser.getEmail(),
                dbUser.getRole().name()
        );
        
      }
    
     
    @PostMapping("/assignTask")
    public String assignTask(@RequestBody Map<String, Object> data) {

        String sql = """
            INSERT INTO task
            (title, description, priority, status, assigned_date, employee_id, admin_id)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """;

        jdbcTemplate.update(
                sql,
                data.get("title"),
                data.get("description"),
                data.get("priority"),
                "PENDING",
                LocalDate.now(),
                Integer.parseInt(data.get("employeeId").toString()),
                Integer.parseInt(data.get("adminId").toString())
        );

        return "Task Assigned Successfully";
    }

    //Emlpoyye call task
    @GetMapping("/viewTask/{id}")
    public List<Map<String,Object>> viewTask(@PathVariable int id){

        String sql="""
        SELECT
        id,
        title,
        description,
        priority,
        status,
        assigned_date
        FROM task
        WHERE employee_id=?
        ORDER BY id DESC
        """;

        return jdbcTemplate.queryForList(sql,id);
    }
    
 // Employee Action Page
    @GetMapping("/actionTask/{id}")
    public List<Map<String,Object>> actionTask(@PathVariable int id){

        String sql="""
        SELECT
            id,
            title,
            description,
            priority,
            status,
            assigned_date
        FROM task
        WHERE employee_id=?
        ORDER BY id DESC
        """;

        return jdbcTemplate.queryForList(sql,id);
    }
    
    @PutMapping("/updateTaskStatus")
    public String updateTaskStatus(@RequestBody Map<String,Object> data){

        String sql="""
        UPDATE task
        SET
        status=?,
        action=?
        WHERE id=?
        """;

        jdbcTemplate.update(

                sql,

                data.get("status"),
                data.get("action"),
                data.get("taskId")

        );

        return "Updated";

    }
    @GetMapping("/checkTaskStatus")
    public List<Map<String,Object>> checkTaskStatus(){

        String sql="""

        SELECT

        t.id,
        e.name,
        t.title,
        t.priority,
        t.status,
        t.action,
        t.assigned_date

        FROM task t

        JOIN entityemp e

        ON t.employee_id=e.id

        ORDER BY t.id DESC

        """;

        return jdbcTemplate.queryForList(sql);

    }
    
    
    @GetMapping("/allTaskSummary")
    public Map<String,Object> allTaskSummary(){

        Map<String,Object> map=new HashMap<>();

        Integer total=jdbcTemplate.queryForObject(
                "select count(*) from task",
                Integer.class);

        Integer pending=jdbcTemplate.queryForObject(
                "select count(*) from task where status='PENDING'",
                Integer.class);

        Integer progress=jdbcTemplate.queryForObject(
                "select count(*) from task where status='IN_PROGRESS'",
                Integer.class);

        Integer completed=jdbcTemplate.queryForObject(
                "select count(*) from task where status='COMPLETED'",
                Integer.class);

        List<Map<String,Object>> tasks=jdbcTemplate.queryForList("""

                select
                t.id,
                e.name,
                t.title,
                t.priority,
                t.status,
                t.assigned_date

                from task t
                join entityemp e
                on t.employee_id=e.id

                order by t.id desc

                """);

        map.put("total",total);
        map.put("pending",pending);
        map.put("progress",progress);
        map.put("completed",completed);
        map.put("tasks",tasks);

        return map;

    }
    
    @GetMapping("/adminDashboard")
    public Map<String,Object> adminDashboard(){

        Map<String,Object> map=new HashMap<>();

        Integer employees=jdbcTemplate.queryForObject(
                "select count(*) from entityemp where role='EMPLOYEE'",
                Integer.class);

        Integer tasks=jdbcTemplate.queryForObject(
                "select count(*) from task",
                Integer.class);

        Integer pending=jdbcTemplate.queryForObject(
                "select count(*) from task where status='PENDING'",
                Integer.class);

        Integer progress=jdbcTemplate.queryForObject(
                "select count(*) from task where status='IN_PROGRESS'",
                Integer.class);

        Integer completed=jdbcTemplate.queryForObject(
                "select count(*) from task where status='COMPLETED'",
                Integer.class);

        List<Map<String,Object>> recent=jdbcTemplate.queryForList("""

                SELECT

                t.id,
                e.name,
                t.title,
                t.priority,
                t.status

                FROM task t

                JOIN entityemp e

                ON t.employee_id=e.id

                ORDER BY t.id DESC

                LIMIT 5

                """);

        map.put("employees",employees);
        map.put("tasks",tasks);
        map.put("pending",pending);
        map.put("progress",progress);
        map.put("completed",completed);
        map.put("recent",recent);

        return map;

    }
    
    @PostMapping("/sendMessage")
    public String sendMessage(@RequestBody Map<String,Object> data){

        String sql = """
        INSERT INTO contact_message
        (employee_id,subject,message)
        VALUES(?,?,?)
        """;

        jdbcTemplate.update(

                sql,

                Integer.parseInt(data.get("employeeId").toString()),
                data.get("subject").toString(),
                data.get("message").toString()

        );

        return "Message Sent Successfully";
    }
    
    
    @GetMapping("/myMessages/{id}")
    public List<Map<String,Object>> myMessages(@PathVariable int id){

        String sql="""

        SELECT

        id,
        subject,
        message,
        reply,
        status,
        send_date

        FROM contact_message

        WHERE employee_id=?

        ORDER BY id DESC

        """;

        return jdbcTemplate.queryForList(sql,id);

    }
    
    @GetMapping("/contactMessages")
    public List<Map<String,Object>> contactMessages(){

        String sql="""

        SELECT

        c.id,
        e.name,
        c.subject,
        c.message,
        c.reply,
        c.status,
        c.send_date

        FROM contact_message c

        JOIN entityemp e

        ON c.employee_id=e.id

        ORDER BY c.id DESC

        """;

        return jdbcTemplate.queryForList(sql);

    }
    
    
    @PutMapping("/replyMessage")
    public String replyMessage(@RequestBody Map<String,Object> data){

        String sql="""

        UPDATE contact_message

        SET

        reply=?,
        status='REPLIED'

        WHERE id=?

        """;

        jdbcTemplate.update(

                sql,

                data.get("reply"),
                data.get("id")

        );

        return "Reply Sent";

    }
    
    @GetMapping("/employeeDashboard/{id}")
    public Map<String,Object> employeeDashboard(@PathVariable int id){

        Map<String,Object> map = new HashMap<>();

        Integer total = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM task WHERE employee_id=?",
                Integer.class,
                id
        );

        Integer pending = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM task WHERE employee_id=? AND status='PENDING'",
                Integer.class,
                id
        );

        Integer completed = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM task WHERE employee_id=? AND status='COMPLETED'",
                Integer.class,
                id
        );

        map.put("total", total);
        map.put("pending", pending);
        map.put("completed", completed);

        return map;
    }

   
}