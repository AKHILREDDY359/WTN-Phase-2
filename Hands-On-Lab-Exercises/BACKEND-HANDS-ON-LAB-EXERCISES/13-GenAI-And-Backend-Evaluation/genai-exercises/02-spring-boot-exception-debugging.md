# Exercise 2: Explaining & Debugging a Spring Boot Exception

## Sample Exception

```text
org.springframework.beans.factory.NoSuchBeanDefinitionException:
No qualifying bean of type 'com.wtn.mini.student.StudentRepository' available
```

*(Another common example observed during Exercise 09: `feign.FeignException$ServiceUnavailable: [503] Load balancer does not contain an instance for the service COURSE-SERVICE`.)*

## Explanation

Spring tries to inject `StudentRepository` into `StudentService` using `@Autowired` or constructor injection, but it could not find a matching bean registered in the Spring application context.

### Common Causes
1. The repository interface does not extend `JpaRepository` or lacks `@Repository`.
2. The repository lives in a package **outside** the `@SpringBootApplication` base package, so component scanning skips it.
3. Missing Spring Data JPA dependency (`spring-boot-starter-data-jpa`) in `pom.xml`.
4. For the Feign `503` error: the target microservice has not finished registering in Eureka yet, or the `@FeignClient(name = "...")` does not match `spring.application.name`.

## Step-by-Step Debugging

1. **Read the root cause** at the bottom of the stack trace — look for the exact class name and annotation missing.
2. **Verify package layout** — ensure `repository`, `service`, and `controller` are sub-packages of the main `@SpringBootApplication` class.
3. **Check annotations & inheritance** — confirm `extends JpaRepository<Student, Integer>` (or `@Service` / `@Repository` / `@RestController`).
4. **Check `pom.xml`** — verify `spring-boot-starter-data-jpa` is present and reload Maven.
5. **For Eureka / Feign `503`** — open `http://localhost:8761`, confirm the service name matches exactly, and wait ~30 seconds for Eureka's cache to refresh.
