package br.com.trocadesaberes.service;

import br.com.trocadesaberes.model.*;
import br.com.trocadesaberes.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import java.time.Duration;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AiRecommendationService {
    private final MemberRepository members;
    private final SkillRepository skills;
    private final WebClient client;
    private final String apiKey;
    private final String model;

    public AiRecommendationService(MemberRepository members, SkillRepository skills,
            @Value("${app.ai.base-url}") String baseUrl,
            @Value("${app.ai.api-key}") String apiKey,
            @Value("${app.ai.model}") String model) {
        this.members = members;
        this.skills = skills;
        this.client = WebClient.builder().baseUrl(baseUrl).build();
        this.apiKey = apiKey;
        this.model = model;
    }

    public Map<String, Object> recommend(Long memberId) {
        Member member = members.findById(memberId)
            .orElseThrow(() -> new IllegalArgumentException("Pessoa não encontrada."));
        List<Skill> mine = skills.findByMemberId(memberId);
        List<Skill> all = skills.findAll();

        String profile = "Pessoa: " + member.getName() + ", cidade: " + member.getCity()
            + ". Habilidades: " + mine.stream()
                .map(s -> s.getType() + ": " + s.getName()).collect(Collectors.joining("; "));
        List<String> candidates = all.stream()
            .filter(s -> !s.getMember().getId().equals(memberId))
            .map(s -> s.getMember().getName() + " (" + s.getMember().getCity() + ") — "
                + (s.getType() == SkillType.TEACH ? "ensina " : "quer aprender ") + s.getName())
            .distinct().limit(30).toList();

        if (apiKey == null || apiKey.isBlank()) {
            return Map.of("mode", "local-fallback", "recommendation",
                "A IA generativa ainda não está configurada. " +
                "Use as habilidades cadastradas para encontrar pessoas com interesses em comum.",
                "candidates", candidates);
        }

        String prompt = "Analise o perfil e as opções abaixo. Sugira até três conexões úteis, " +
            "com justificativa simples e respeitosa. Não invente dados. Se não houver compatibilidade, " +
            "diga isso claramente. Perfil: " + profile + ". Opções: " + candidates;

        Map<String, Object> payload = Map.of(
            "model", model,
            "messages", List.of(
                Map.of("role", "system", "content", "Você é um assistente de conexão comunitária para pessoas 50+. Use linguagem clara, acolhedora e objetiva."),
                Map.of("role", "user", "content", prompt)
            ),
            "temperature", 0.3
        );

        Map response = client.post().uri("/chat/completions")
            .contentType(MediaType.APPLICATION_JSON)
            .headers(headers -> headers.setBearerAuth(apiKey))
            .bodyValue(payload)
            .retrieve().bodyToMono(Map.class).block(Duration.ofSeconds(20));

        String answer = "Não foi possível obter uma recomendação neste momento.";
        if (response != null && response.get("choices") instanceof List<?> choices && !choices.isEmpty()) {
            Object first = choices.get(0);
            if (first instanceof Map<?, ?> choice && choice.get("message") instanceof Map<?, ?> message) {
                Object content = message.get("content");
                if (content instanceof String text && !text.isBlank()) answer = text;
            }
        }
        return Map.of("mode", "generative-ai", "recommendation", answer);
    }
}
