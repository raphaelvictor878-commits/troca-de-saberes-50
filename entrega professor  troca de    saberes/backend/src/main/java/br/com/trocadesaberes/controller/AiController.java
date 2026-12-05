package br.com.trocadesaberes.controller;

import br.com.trocadesaberes.service.AiRecommendationService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {
    private final AiRecommendationService service;
    public AiController(AiRecommendationService service) { this.service = service; }

    @PostMapping("/recommendations/{memberId}")
    public Map<String, Object> recommend(@PathVariable Long memberId) {
        return service.recommend(memberId);
    }
}
