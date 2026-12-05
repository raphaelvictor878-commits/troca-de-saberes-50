package br.com.trocadesaberes.controller;

import br.com.trocadesaberes.dto.*;
import br.com.trocadesaberes.service.MemberService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class MemberController {
    private final MemberService service;
    public MemberController(MemberService service) { this.service = service; }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public MemberResponse create(@Valid @RequestBody MemberRequest request) { return service.create(request); }

    @GetMapping public List<MemberResponse> findAll() { return service.findAll(); }

    @GetMapping("/{id}") public MemberResponse findById(@PathVariable Long id) { return service.findById(id); }
}
