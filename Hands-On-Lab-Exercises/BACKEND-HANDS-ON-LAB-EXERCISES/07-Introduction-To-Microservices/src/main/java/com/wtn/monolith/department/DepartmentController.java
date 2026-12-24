package com.wtn.monolith.department;

import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/departments")
public class DepartmentController {

    private List<Department> departments = new ArrayList<>();

    public DepartmentController() {
        departments.add(new Department(1, "CSE"));
        departments.add(new Department(2, "ECE"));
    }

    @GetMapping
    public List<Department> getAllDepartments() {
        return departments;
    }

    @PostMapping
    public Department addDepartment(@RequestBody Department department) {
        departments.add(department);
        return department;
    }

    public Department findById(int id) {
        for (Department d : departments) {
            if (d.getDepartmentId() == id) {
                return d;
            }
        }
        return null;
    }
}
