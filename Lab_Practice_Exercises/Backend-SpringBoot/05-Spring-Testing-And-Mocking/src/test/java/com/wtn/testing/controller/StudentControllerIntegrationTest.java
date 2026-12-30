package com.wtn.testing.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wtn.testing.model.Student;
import com.wtn.testing.repository.InMemoryStudentRepository;
import com.wtn.testing.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class StudentControllerIntegrationTest {

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        InMemoryStudentRepository repository = new InMemoryStudentRepository();
        StudentService service = new StudentService(repository);
        StudentController controller = new StudentController(service);
        mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
        objectMapper = new ObjectMapper();
    }

    @Test
    void testGetAllStudents() throws Exception {
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    void testCreateStudentEndpoint() throws Exception {
        Student student = new Student(103, "Kiran Das", "IT", "kiran@example.edu", 91.0);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(student)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Kiran Das"));
    }

    @Test
    void testGetStudentByIdAndNotFound() throws Exception {
        mockMvc.perform(get("/students/101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Ananya Rao"));

        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testDeleteStudentEndpoint() throws Exception {
        mockMvc.perform(delete("/students/102"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/students/102"))
                .andExpect(status().isNotFound());
    }
}
