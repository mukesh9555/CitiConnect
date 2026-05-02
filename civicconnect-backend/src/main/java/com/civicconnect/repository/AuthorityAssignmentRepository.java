package com.civicconnect.repository;

import com.civicconnect.entity.AuthorityAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AuthorityAssignmentRepository extends JpaRepository<AuthorityAssignment, Long> {
    Optional<AuthorityAssignment> findByComplaintId(Long complaintId);
}
