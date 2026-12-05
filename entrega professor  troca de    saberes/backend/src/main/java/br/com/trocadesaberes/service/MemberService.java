package br.com.trocadesaberes.service;

import br.com.trocadesaberes.dto.*;
import br.com.trocadesaberes.model.Member;
import br.com.trocadesaberes.repository.MemberRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class MemberService {
    private final MemberRepository repository;
    public MemberService(MemberRepository repository) { this.repository = repository; }

    @Transactional
    public MemberResponse create(MemberRequest request) {
        if (repository.findByEmailIgnoreCase(request.email()).isPresent()) {
            throw new IllegalArgumentException("Já existe um cadastro com este e-mail.");
        }
        Member member = new Member(request.name().trim(), request.email().trim().toLowerCase(),
            request.age(), request.city().trim(), request.bio());
        return MemberResponse.from(repository.save(member));
    }

    @Transactional(readOnly = true)
    public List<MemberResponse> findAll() {
        return repository.findAll().stream().map(MemberResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public MemberResponse findById(Long id) {
        return MemberResponse.from(repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Pessoa não encontrada.")));
    }

    public Member getEntity(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Pessoa não encontrada."));
    }
}
