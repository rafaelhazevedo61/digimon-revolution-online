package com.dro.modules.player.application;

import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.api.PlayerLanguageController.Save;
import com.dro.shared.exception.*;
import jakarta.validation.Validation;
import org.junit.jupiter.api.*;
import org.springframework.jdbc.core.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PlayerLanguageServiceTest {
    final JdbcTemplate jdbc=mock(JdbcTemplate.class);final PlayerRepository players=mock(PlayerRepository.class);final UUID id=UUID.randomUUID();
    final PlayerLanguageService service=new PlayerLanguageService(jdbc,players);
    @Test void readMissingPreferenceDoesNotCreateData(){when(players.existsById(id)).thenReturn(true);when(jdbc.query(anyString(),org.mockito.ArgumentMatchers.<RowMapper<String>>any(),eq(id))).thenReturn(List.of());assertNull(service.get(id).language());verify(jdbc,never()).update(anyString(),any(Object[].class));}
    @Test void savingOnlyAddressesAuthenticatedPlayerAndReturnsStoredValue(){when(players.findByIdForUpdate(id)).thenReturn(Optional.of(Player.builder().id(id).build()));when(jdbc.query(anyString(),org.mockito.ArgumentMatchers.<RowMapper<String>>any(),eq(id))).thenReturn(List.of("es"));assertEquals("es",service.set(id,"es",false).language());verify(jdbc).update(anyString(),eq(id),eq("es"),eq(false));}
    @Test void initializationReturnsExistingPreferenceInsteadOfClaimingItOverwroteIt(){when(players.findByIdForUpdate(id)).thenReturn(Optional.of(Player.builder().id(id).build()));when(jdbc.query(anyString(),org.mockito.ArgumentMatchers.<RowMapper<String>>any(),eq(id))).thenReturn(List.of("pt"));assertEquals("pt",service.set(id,"en",true).language());verify(jdbc).update(anyString(),eq(id),eq("en"),eq(true));}
    @Test void invalidLanguageAndMissingPlayerNeverWrite(){assertThrows(BadRequestException.class,()->service.set(id,"de",false));assertThrows(BadRequestException.class,()->service.set(id,null,false));assertThrows(NotFoundException.class,()->service.set(id,"pt",false));assertThrows(NotFoundException.class,()->service.get(id));verifyNoInteractions(jdbc);}
    @Test void requestRejectsUnsupportedCodes(){try(var f=Validation.buildDefaultValidatorFactory()){var v=f.getValidator();for(String code:List.of("pt","en","es"))assertTrue(v.validate(new Save(code,false)).isEmpty());assertFalse(v.validate(new Save("en-US",false)).isEmpty());assertFalse(v.validate(new Save(null,false)).isEmpty());}}
}
