package br.com.trocadesaberes.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "knowledge_exchanges")
public class KnowledgeExchange {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "requester_id", nullable = false)
    private Member requester;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "receiver_id", nullable = false)
    private Member receiver;

    @Column(nullable = false, length = 120)
    private String subject;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 12)
    private ExchangeStatus status = ExchangeStatus.PENDING;
    private Boolean declined;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    protected KnowledgeExchange() {}

    public KnowledgeExchange(Member requester, Member receiver, String subject) {
        this.requester = requester;
        this.receiver = receiver;
        this.subject = subject;
    }

    public Long getId() { return id; }
    public Member getRequester() { return requester; }
    public Member getReceiver() { return receiver; }
    public String getSubject() { return subject; }
    public ExchangeStatus getStatus() { return Boolean.TRUE.equals(declined) ? ExchangeStatus.DECLINED : status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setStatus(ExchangeStatus status) { this.declined = status == ExchangeStatus.DECLINED;
        this.status = declined ? ExchangeStatus.CANCELLED : status; }
}
