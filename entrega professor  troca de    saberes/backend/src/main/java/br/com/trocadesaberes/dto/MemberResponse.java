package br.com.trocadesaberes.dto;

import br.com.trocadesaberes.model.Member;

public record MemberResponse(Long id, String name, String email, Integer age, String city, String bio) {
    public static MemberResponse from(Member member) {
        return new MemberResponse(member.getId(), member.getName(), member.getEmail(),
            member.getAge(), member.getCity(), member.getBio());
    }
}
