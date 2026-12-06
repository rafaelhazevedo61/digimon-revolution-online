package com.dro.modules.player.application;

import com.dro.modules.player.infra.PlayerRepository;
import com.dro.shared.exception.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class PlayerLanguageService {
    public record Preference(String language) {}
    private final JdbcTemplate jdbc;private final PlayerRepository players;
    public PlayerLanguageService(JdbcTemplate jdbc,PlayerRepository players){this.jdbc=jdbc;this.players=players;}
    @Transactional(readOnly=true) public Preference get(UUID playerId){
        if(!players.existsById(playerId))throw new NotFoundException("Jogador não encontrado");
        return new Preference(jdbc.query("SELECT language FROM player_language_preferences WHERE player_id=?",(r,n)->r.getString(1),playerId).stream().findFirst().orElse(null));
    }
    @Transactional public Preference set(UUID playerId,String language,boolean initialize){
        if(language==null||!Set.of("pt","en","es").contains(language))throw new BadRequestException("Idioma inválido");
        players.findByIdForUpdate(playerId).orElseThrow(()->new NotFoundException("Jogador não encontrado"));
        jdbc.update("""
            INSERT INTO player_language_preferences(player_id,language,updated_at) VALUES(?,?,CURRENT_TIMESTAMP)
            ON CONFLICT(player_id) DO UPDATE SET language=EXCLUDED.language,updated_at=EXCLUDED.updated_at WHERE NOT ?
            """,playerId,language,initialize);
        return new Preference(jdbc.query("SELECT language FROM player_language_preferences WHERE player_id=?",(r,n)->r.getString(1),playerId).stream().findFirst().orElseThrow());
    }
}
