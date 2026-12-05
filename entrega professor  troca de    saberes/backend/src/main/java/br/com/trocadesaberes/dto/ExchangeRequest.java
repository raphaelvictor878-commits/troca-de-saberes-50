package br.com.trocadesaberes.dto;

import jakarta.validation.constraints.*;

public record ExchangeRequest(
    @NotNull Long requesterId,
    @NotNull Long receiverId,
    @NotBlank @Size(max = 120) String subject
) {}
