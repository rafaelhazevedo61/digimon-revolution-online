package com.dro.shared.audit;

import com.dro.shared.observability.CorrelationIdContext;
import org.springframework.stereotype.Service;
import java.util.Map;

/**
 * Fachada para publicar operações de negócio concluídas no Transactional Outbox.
 */
@Service
public class TransactionAuditPublisher {
    private final AuditOutboxService outboxService;
    private final com.dro.modules.activityhistory.application.PlayerActivityRecorder history;

    /**
     * Enfileira uma auditoria positiva com o correlation ID da requisição atual.
     */
    @org.springframework.transaction.annotation.Transactional
    public void success(String eventId, String eventType, String aggregateType, String aggregateId, Map<String, Object> payload) {
        outboxService.enqueue(eventId, eventType, aggregateType, aggregateId, CorrelationIdContext.current(), payload);
        if (history != null) history.record(eventId, eventType, payload);
    }

    public TransactionAuditPublisher(final AuditOutboxService outboxService) {
        this(outboxService, null);
    }
    @org.springframework.beans.factory.annotation.Autowired
    public TransactionAuditPublisher(AuditOutboxService outboxService, com.dro.modules.activityhistory.application.PlayerActivityRecorder history) {
        this.outboxService = outboxService;
        this.history = history;
    }
}
