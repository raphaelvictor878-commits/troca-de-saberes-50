package br.com.trocadesaberes.dto;

import br.com.trocadesaberes.model.Skill;

public record SkillResponse(Long id, String name, String description, String type,
                            Long memberId, String memberName, String city) {
    public static SkillResponse from(Skill skill) {
        return new SkillResponse(skill.getId(), skill.getName(), skill.getDescription(),
            skill.getType().name(), skill.getMember().getId(), skill.getMember().getName(),
            skill.getMember().getCity());
    }
}
