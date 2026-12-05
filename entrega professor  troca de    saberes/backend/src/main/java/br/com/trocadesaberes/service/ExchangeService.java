package br.com.trocadesaberes.service;

import br.com.trocadesaberes.dto.*;
import br.com.trocadesaberes.model.*;
import br.com.trocadesaberes.repository.ExchangeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ExchangeService {
    @jakarta.persistence.PersistenceContext
    private jakarta.persistence.EntityManager db;
    private final ExchangeRepository repository;
    private final MemberService memberService;
    public ExchangeService(ExchangeRepository repository, MemberService memberService) {
        this.repository = repository; this.memberService = memberService;
    }

    @Transactional
    public ExchangeResponse create(ExchangeRequest request) {
        if (request.requesterId().equals(request.receiverId())) {
            throw new IllegalArgumentException("Não é possível solicitar uma troca para o próprio perfil.");
        }
        Member requester = memberService.getEntity(request.requesterId());
        Member receiver = memberService.getEntity(request.receiverId());
        return ExchangeResponse.from(repository.save(
            new KnowledgeExchange(requester, receiver, request.subject().trim())));
    }

    @Transactional(readOnly = true)
    public List<ExchangeResponse> findAll(Long memberId) {
        List<KnowledgeExchange> items = memberId == null ? repository.findAll()
            : repository.findByRequesterIdOrReceiverId(memberId, memberId);
        return items.stream().map(ExchangeResponse::from).toList();
    }

    @Transactional
    public ExchangeResponse updateStatus(Long id, ExchangeStatus status) {
        KnowledgeExchange exchange = db.find(KnowledgeExchange.class, id, jakarta.persistence.LockModeType.PESSIMISTIC_WRITE);
        if (exchange == null) throw new IllegalArgumentException("Solicitação não encontrada.");
        if ((status == ExchangeStatus.ACCEPTED || status == ExchangeStatus.DECLINED)
            && exchange.getStatus() != ExchangeStatus.PENDING && exchange.getStatus() != status)
            throw new IllegalArgumentException("A proposta já recebeu uma resposta. Atualize a página.");
        exchange.setStatus(status);
        return ExchangeResponse.from(exchange);
    }
}
