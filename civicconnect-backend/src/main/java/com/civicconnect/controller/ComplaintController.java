package com.civicconnect.controller;

import com.civicconnect.entity.Complaint;
import com.civicconnect.entity.User;
import com.civicconnect.repository.ComplaintRepository;
import com.civicconnect.repository.UserRepository;
import com.civicconnect.service.PriorityScoreService;
import com.civicconnect.service.DuplicateDetectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final PriorityScoreService priorityScoreService;
    private final DuplicateDetectionService duplicateDetectionService;

    @PostMapping
    public ResponseEntity<?> createComplaint(@RequestBody Complaint complaint, @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        complaint.setUser(user);
        
        // Calculate dynamic smart priority
        complaint.setPriorityScore(priorityScoreService.calculateScore(complaint));
        
        Complaint saved = complaintRepository.save(complaint);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/check-duplicate")
    public ResponseEntity<List<Complaint>> checkDuplicate(@RequestParam String title, @RequestParam String category) {
        return ResponseEntity.ok(duplicateDetectionService.findProbableDuplicates(title, category));
    }

    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(complaintRepository.findAll());
    }

    @GetMapping("/my")
    public ResponseEntity<List<Complaint>> getMyComplaints(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        return ResponseEntity.ok(complaintRepository.findByUserIdOrderByCreatedAtDesc(user.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaint(@PathVariable Long id) {
        return complaintRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
