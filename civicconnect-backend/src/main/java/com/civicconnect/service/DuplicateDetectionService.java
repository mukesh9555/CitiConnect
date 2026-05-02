package com.civicconnect.service;

import com.civicconnect.entity.Complaint;
import com.civicconnect.repository.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DuplicateDetectionService {

    private final ComplaintRepository complaintRepository;

    public List<Complaint> findProbableDuplicates(String title, String category) {
        List<Complaint> allInCategory = complaintRepository.findAll().stream()
                .filter(c -> c.getCategory().equalsIgnoreCase(category))
                .collect(Collectors.toList());

        return allInCategory.stream()
                .filter(c -> calculateSimilarity(c.getTitle().toLowerCase(), title.toLowerCase()) > 0.4)
                .limit(3)
                .collect(Collectors.toList());
    }

    private double calculateSimilarity(String s1, String s2) {
        String[] words1 = s1.split("\\s+");
        String[] words2 = s2.split("\\s+");
        int matches = 0;
        for (String w1 : words1) {
            if (w1.length() < 3) continue;
            for (String w2 : words2) {
                if (w1.equals(w2)) matches++;
            }
        }
        return (double) matches / Math.max(1, Math.max(words1.length, words2.length));
    }
}
