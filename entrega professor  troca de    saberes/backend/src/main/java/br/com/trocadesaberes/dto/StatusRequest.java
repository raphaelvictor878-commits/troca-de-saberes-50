package br.com.trocadesaberes.dto;

import br.com.trocadesaberes.model.ExchangeStatus;
import jakarta.validation.constraints.NotNull;

public record StatusRequest(@NotNull ExchangeStatus status) {}
