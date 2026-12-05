package br.com.trocadesaberes.repository;

import br.com.trocadesaberes.model.KnowledgeExchange;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExchangeRepository extends JpaRepository<KnowledgeExchange, Long> {
    List<KnowledgeExchange> findByRequesterIdOrReceiverId(Long requesterId, Long receiverId);
}
