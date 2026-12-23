package com.wtn.studentapi;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wtn.studentapi.controller.StudentController;
import com.wtn.studentapi.model.Student;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class StudentControllerTests {

    private final MockMvc mvc = MockMvcBuilders.standaloneSetup(new StudentController()).build();
    private final ObjectMapper mapper = new ObjectMapper();

    @Test
    void listsAndFetchesInitialStudents() throws Exception {
        mvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));

        mvc.perform(get("/students/101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Ananya Rao"));

        mvc.perform(get("/students/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void createsUpdatesAndDeletesStudent() throws Exception {
        Student created = new Student(null, "Kiran Das", "IT", "kiran.das@example.edu", 91.0);

        mvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(created)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(103))
                .andExpect(jsonPath("$.department").value("IT"));

        Student duplicate = new Student(103, "Dup", "IT", "dup@example.edu", 50.0);
        mvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(duplicate)))
                .andExpect(status().isConflict());

        Student updated = new Student(103, "Kiran Das", "CSE", "kiran.new@example.edu", 94.5);
        mvc.perform(put("/students/103")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("CSE"))
                .andExpect(jsonPath("$.marks").value(94.5));

        mvc.perform(delete("/students/103"))
                .andExpect(status().isOk());

        mvc.perform(get("/students/103"))
                .andExpect(status().isNotFound());

        mvc.perform(put("/students/999")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(updated)))
                .andExpect(status().isNotFound());

        mvc.perform(delete("/students/999"))
                .andExpect(status().isNotFound());
    }
}
