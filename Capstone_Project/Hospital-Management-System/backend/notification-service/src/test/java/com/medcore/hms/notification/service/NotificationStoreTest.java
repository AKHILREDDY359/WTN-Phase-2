package com.medcore.hms.notification.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class NotificationStoreTest {

    @Test
    void recordPrependsNewEventToFeed() {
        NotificationStore store = new NotificationStore();
        int initialSize = store.list().size();

        var created = store.record("appointment.booked", "APT-500 booked", "info");

        assertEquals(initialSize + 1, store.list().size());
        assertEquals(created.id(), store.list().get(0).id());
        assertTrue(created.id().startsWith("EVT-"));
    }
}
