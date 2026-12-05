package br.com.trocadesaberes.repository;

import br.com.trocadesaberes.model.Skill;
import br.com.trocadesaberes.model.SkillType;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SkillRepository extends JpaRepository<Skill, Long> {
    @Override
    @EntityGraph(attributePaths = "member")
    List<Skill> findAll();

    List<Skill> findByType(SkillType type);
    List<Skill> findByMemberId(Long memberId);
}
