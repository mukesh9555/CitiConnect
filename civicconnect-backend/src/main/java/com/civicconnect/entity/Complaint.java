package com.civicconnect.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "complaints")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Complaint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String category;

    private String severity;
    
    private Double latitude;
    
    private Double longitude;
    
    @Column(columnDefinition = "TEXT")
    private String address;
    
    private String mediaUrl;

    @Column(nullable = false)
    private String status;

    private Integer priorityScore;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_authority_id")
    private User assignedAuthority;

    @Column(updatable = false)
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.priorityScore == null) this.priorityScore = 0;
        if (this.status == null) this.status = "RECEIVED";
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
