package com.ucms.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Fee {
    
    private String id;
    private String studentId;
    private String studentName;
    private String department;
    private BigDecimal amount;
    private BigDecimal paidAmount;
    private BigDecimal pendingAmount;
    private String feeType; // TUITION, EXAM, LIBRARY, etc.
    private LocalDate dueDate;
    private LocalDateTime paymentDate;
    private String paymentStatus; // PAID, PENDING, OVERDUE
    private String paymentMethod; // CASH, CARD, ONLINE
    
}