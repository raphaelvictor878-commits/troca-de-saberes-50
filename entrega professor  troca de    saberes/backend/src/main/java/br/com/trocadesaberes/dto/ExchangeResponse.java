package br.com.trocadesaberes.dto;

import br.com.trocadesaberes.model.KnowledgeExchange;
import java.time.LocalDateTime;

public record ExchangeResponse(Long id, Long requesterId, String requesterName,
    Long receiverId, String receiverName, String subject, String status, LocalDateTime createdAt) {
    public static ExchangeResponse from(KnowledgeExchange exchange) {
        return new ExchangeResponse(exchange.getId(), exchange.getRequester().getId(),
            exchange.getRequester().getName(), exchange.getReceiver().getId(),
            exchange.getReceiver().getName(), exchange.getSubject(),
            exchange.getStatus().name(), exchange.getCreatedAt());
    }
}
