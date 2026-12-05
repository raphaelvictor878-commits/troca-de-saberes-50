package br.com.trocadesaberes.dto;

import jakarta.validation.constraints.*;

public record MemberRequest(
    @NotBlank @Size(max = 100) String name,
    @NotBlank @Email @Size(max = 150) String email,
    @NotNull @Min(50) @Max(120) Integer age,
    @NotBlank @Size(max = 80) String city,
    @Size(max = 500) String bio
) {}
