package br.com.trocadesaberes.model;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "plan_orders")
public class PlanOrder {
    @Id public UUID id;
    @ManyToOne(optional = false) public Member member;
    @Column(nullable = false) public String plan;
    @Column(nullable = false) public int totalCents;
    @Column(nullable = false) public Instant createdAt;

    protected PlanOrder() {}

    public PlanOrder(UUID id, Member member, String plan, int totalCents) {
        this.id = id;
        this.member = member;
        this.plan = plan;
        this.totalCents = totalCents;
        this.createdAt = Instant.now();
    }
}
