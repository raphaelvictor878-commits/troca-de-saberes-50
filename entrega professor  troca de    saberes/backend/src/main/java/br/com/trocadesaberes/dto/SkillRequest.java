package br.com.trocadesaberes.dto;

import br.com.trocadesaberes.model.SkillType;
import jakarta.validation.constraints.*;

public record SkillRequest(
    @NotBlank @Size(max = 100) String name,
    @Size(max = 300) String description,
    @NotNull SkillType type,
    @NotNull Long memberId
) {}
