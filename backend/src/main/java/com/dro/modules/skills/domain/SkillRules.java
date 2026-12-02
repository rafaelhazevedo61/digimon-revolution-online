package com.dro.modules.skills.domain;

public final class SkillRules {
    private SkillRules() {}
    public static int cap(int level,int rebirths){return Math.min(10,Math.min(5,1+Math.max(0,level)/10)+Math.min(5,Math.max(0,rebirths)));}
    public static int cost(int current){if(current<1||current>=10)throw new IllegalArgumentException("Nível inválido");return 1000*current*current;}
}
