package br.com.trocadesaberes.controller;

import br.com.trocadesaberes.dto.*;
import br.com.trocadesaberes.model.SkillType;
import br.com.trocadesaberes.service.SkillService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/skills")
public class SkillController {
    private final SkillService service;
    public SkillController(SkillService service) { this.service = service; }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public SkillResponse create(@Valid @RequestBody SkillRequest request) { return service.create(request); }

    @GetMapping
    public List<SkillResponse> findAll(@RequestParam(required = false) SkillType type) {
        return service.findAll(type);
    }

    @GetMapping("/member/{memberId}")
    public List<SkillResponse> findByMember(@PathVariable Long memberId) {
        return service.findByMember(memberId);
    }
}
