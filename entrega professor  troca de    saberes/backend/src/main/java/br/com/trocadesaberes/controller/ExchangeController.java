package br.com.trocadesaberes.controller;

import br.com.trocadesaberes.dto.*;
import br.com.trocadesaberes.model.ExchangeStatus;
import br.com.trocadesaberes.service.ExchangeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/exchanges")
public class ExchangeController {
    private final ExchangeService service;
    public ExchangeController(ExchangeService service) { this.service = service; }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ExchangeResponse create(@Valid @RequestBody ExchangeRequest request) { return service.create(request); }

    @GetMapping
    public List<ExchangeResponse> findAll(@RequestParam(required = false) Long memberId) {
        return service.findAll(memberId);
    }

    @PatchMapping("/{id}/status")
    public ExchangeResponse updateStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest request) {
        return service.updateStatus(id, request.status());
    }
}
