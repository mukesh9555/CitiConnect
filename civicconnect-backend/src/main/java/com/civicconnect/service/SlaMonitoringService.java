package com.civicconnect.service;

import com.civicconnect.entity.AuthorityAssignment;
import com.civicconnect.entity.Complaint;
import com.civicconnect.repository.AuthorityAssignmentRepository;
import com.civicconnect.repository.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SlaMonitoringService {

    private final AuthorityAssignmentRepository assignmentRepository;
    private final ComplaintRepository complaintRepository;

    @Scheduled(fixedRate = 3600000) // Runs every hour
    public void checkSlaBreaches() {
        List<AuthorityAssignment> assignments = assignmentRepository.findAll();
        
        for (AuthorityAssignment assignment : assignments) {
            if (assignment.getDeadline() != null && assignment.getDeadline().isBefore(LocalDateTime.now())) {
                Complaint complaint = assignment.getComplaint();
                if (!"RESOLVED".equals(complaint.getStatus()) && !"REJECTED".equals(complaint.getStatus())) {
                    if ("LOW".equals(complaint.getSeverity())) complaint.setSeverity("MEDIUM");
                    else if ("MEDIUM".equals(complaint.getSeverity())) complaint.setSeverity("HIGH");
                    else if ("HIGH".equals(complaint.getSeverity())) complaint.setSeverity("EMERGENCY");
                    
                    complaintRepository.save(complaint);
                }
            }
        }
    }
}
