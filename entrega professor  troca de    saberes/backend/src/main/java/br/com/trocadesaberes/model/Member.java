package br.com.trocadesaberes.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "members")
public class Member {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String name;

    @NotBlank @Email @Size(max = 150)
    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @NotNull @Min(50) @Max(120)
    @Column(nullable = false)
    private Integer age;

    @NotBlank @Size(max = 80)
    @Column(nullable = false, length = 80)
    private String city;

    @Size(max = 500)
    @Column(length = 500)
    private String bio;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    protected Member() {}

    public Member(String name, String email, Integer age, String city, String bio) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.city = city;
        this.bio = bio;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public Integer getAge() { return age; }
    public String getCity() { return city; }
    public String getBio() { return bio; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
