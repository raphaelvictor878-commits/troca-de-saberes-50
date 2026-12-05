package br.com.trocadesaberes.controller;

import br.com.trocadesaberes.model.Member;
import br.com.trocadesaberes.model.PlanOrder;
import jakarta.persistence.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/plans")
public class PlanController {
    private final EntityManager db;
    public PlanController(EntityManager db) { this.db = db; }

    public record Plan(String code, String name, int cents) {}
    public record Checkout(@NotNull UUID requestId, @NotNull Long memberId, @NotNull String plan) {}
    public record Receipt(UUID number, String plan, int totalCents, String status) {}

    @GetMapping
    public List<Plan> catalog() {
        return List.of(new Plan("APOIADOR", "Apoiador", 1490), new Plan("PARCEIRO", "Parceiro", 14990));
    }

    @PostMapping("/orders")
    @Transactional
    public Receipt checkout(@Valid @RequestBody Checkout request) {
        Plan plan = catalog().stream().filter(p -> p.code().equals(request.plan())).findFirst()
            .orElseThrow(() -> new IllegalArgumentException("Plano indisponível."));
        Member member = db.find(Member.class, request.memberId(), LockModeType.PESSIMISTIC_WRITE);
        if (member == null) throw new IllegalArgumentException("Selecione um perfil cadastrado.");
        PlanOrder order = db.find(PlanOrder.class, request.requestId());
        if (order == null) {
            order = new PlanOrder(request.requestId(), member, plan.code(), plan.cents());
            db.persist(order);
        } else if (!order.member.getId().equals(member.getId()) || !order.plan.equals(plan.code())) {
            throw new IllegalArgumentException("Este número já pertence a outro pedido.");
        }
        return new Receipt(order.id, order.plan, order.totalCents, "DEMONSTRACAO");
    }
}
