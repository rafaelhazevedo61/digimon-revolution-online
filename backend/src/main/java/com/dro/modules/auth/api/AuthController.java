package com.dro.modules.auth.api;

import com.dro.modules.auth.api.dto.request.LoginRequest;
import com.dro.modules.auth.api.dto.response.LoginResponse;
import com.dro.modules.auth.api.dto.request.RegisterRequest;
import com.dro.modules.auth.application.LoginUseCase;
import com.dro.modules.auth.application.RegisterUseCase;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Componente da camada de controller da API do módulo de Autenticação.
 */
@RestController
@RequestMapping("/auth")
public class AuthController {
    private final RegisterUseCase registerUseCase;
    private final LoginUseCase loginUseCase;
    private final com.dro.modules.auth.email.AccountEmailService accountEmail;

    @PostMapping("/register")
    public ResponseEntity<java.util.Map<String,Boolean>> register(@RequestBody @Valid RegisterRequest request) {
        registerUseCase.execute(request);
        return ResponseEntity.ok(java.util.Map.of("verificationRequired",accountEmail.requiredForRegistration()));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody @Valid LoginRequest request) {
        return ResponseEntity.ok(loginUseCase.execute(request));
    }

    public AuthController(final RegisterUseCase registerUseCase, final LoginUseCase loginUseCase, com.dro.modules.auth.email.AccountEmailService accountEmail) {
        this.accountEmail=accountEmail;
        this.registerUseCase = registerUseCase;
        this.loginUseCase = loginUseCase;
    }
}
