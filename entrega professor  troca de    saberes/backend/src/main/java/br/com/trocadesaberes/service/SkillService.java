package br.com.trocadesaberes.service;

import br.com.trocadesaberes.dto.*;
import br.com.trocadesaberes.model.*;
import br.com.trocadesaberes.repository.SkillRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class SkillService {
    private final SkillRepository repository;
    private final MemberService memberService;
    public SkillService(SkillRepository repository, MemberService memberService) {
        this.repository = repository; this.memberService = memberService;
    }

    @Transactional
    public SkillResponse create(SkillRequest request) {
        Member member = memberService.getEntity(request.memberId());
        return SkillResponse.from(repository.save(new Skill(request.name().trim(),
            request.description(), request.type(), member)));
    }

    @Transactional(readOnly = true)
    public List<SkillResponse> findAll(SkillType type) {
        List<Skill> skills = type == null ? repository.findAll() : repository.findByType(type);
        return skills.stream().map(SkillResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public List<SkillResponse> findByMember(Long memberId) {
        return repository.findByMemberId(memberId).stream().map(SkillResponse::from).toList();
    }
}
