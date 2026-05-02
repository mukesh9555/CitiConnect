package com.civicconnect.service;

import com.civicconnect.entity.Complaint;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

@Service
public class PriorityScoreService {
    
    public int calculateScore(Complaint complaint) {
        int score = 0;
        
        if (complaint.getSeverity() != null) {
            switch (complaint.getSeverity()) {
                case "EMERGENCY": score += 50; break;
                case "HIGH": score += 30; break;
                case "MEDIUM": score += 10; break;
                default: break;
            }
        }
        
        if (complaint.getCreatedAt() != null) {
            long hoursOld = ChronoUnit.HOURS.between(complaint.getCreatedAt(), LocalDateTime.now());
            score += Math.min(hoursOld, 100); 
        }
        
        return score;
    }
}
