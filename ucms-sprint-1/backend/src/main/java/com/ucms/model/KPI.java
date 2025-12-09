package com.ucms.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "kpis")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class KPI {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Column(nullable = false)
    private String academicYear;
    
    @Column(nullable = false)
    private String semester;
    
    @Column(nullable = false)
    private Integer teachingHours;
    
    private Integer researchPublications;
    private Integer mentoringActivities;
    private Integer adminDuties;
    private Integer labWorkHours;
    private Integer fdpWorkshops;
    
    @Column(nullable = false)
    private Double totalScore;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status = Status.PENDING;
    
    @Column(nullable = false)
    private LocalDateTime submittedAt;
    
    private LocalDateTime reviewedAt;
    private String reviewComments;
    private String reviewedBy;
    
    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
        calculateTotalScore();
    }
    
    public void calculateTotalScore() {
        this.totalScore = (teachingHours * 2.0) + 
                         (researchPublications * 10.0) + 
                         (mentoringActivities * 5.0) + 
                         (adminDuties * 3.0) + 
                         (labWorkHours * 1.5) + 
                         (fdpWorkshops * 8.0);
    }
    
    public enum Status {
        PENDING, APPROVED, REJECTED
    }
}