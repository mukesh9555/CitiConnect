package com.civicconnect.controller;

import com.civicconnect.entity.AuthorityAssignment;
import com.civicconnect.entity.Complaint;
import com.civicconnect.entity.User;
import com.civicconnect.repository.AuthorityAssignmentRepository;
import com.civicconnect.repository.ComplaintRepository;
import com.civicconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/authority")
@RequiredArgsConstructor
public class AuthorityController {

    private final ComplaintRepository complaintRepository;
    private final AuthorityAssignmentRepository authorityAssignmentRepository;
    private final UserRepository userRepository;

    @GetMapping("/complaints")
    public ResponseEntity<List<Complaint>> getDashboardComplaints() {
        return ResponseEntity.ok(complaintRepository.findAll());
    }

    @PutMapping("/update-status/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status, @AuthenticationPrincipal UserDetails userDetails) {
        Complaint complaint = complaintRepository.findById(id).orElseThrow();
        complaint.setStatus(status);
        complaintRepository.save(complaint);
        return ResponseEntity.ok("Status updated");
    }

    @PostMapping("/assign/{complaintId}")
    public ResponseEntity<?> assignComplaint(@PathVariable Long complaintId, @RequestBody AuthorityAssignment assignment, @AuthenticationPrincipal UserDetails userDetails) {
        Complaint complaint = complaintRepository.findById(complaintId).orElseThrow();
        User authority = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        
        assignment.setComplaint(complaint);
        assignment.setAuthority(authority);
        assignment.setStatus("ASSIGNED");
        
        authorityAssignmentRepository.save(assignment);
        
        complaint.setStatus("ASSIGNED");
        complaintRepository.save(complaint);
        
        return ResponseEntity.ok("Assigned successfully");
    }
}
