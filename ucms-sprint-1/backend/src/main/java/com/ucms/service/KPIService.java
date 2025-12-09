package com.ucms.service;

import com.ucms.model.KPI;
import com.ucms.model.User;
import com.ucms.repository.KPIRepository;
import com.ucms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class KPIService {
    
    @Autowired
    private KPIRepository kpiRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public KPI submitKPI(KPI kpi, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Check if KPI already exists for this period
        Optional<KPI> existingKPI = kpiRepository.findByUserIdAndAcademicYearAndSemester(
                user.getId(), kpi.getAcademicYear(), kpi.getSemester());
                
        if (existingKPI.isPresent()) {
            throw new RuntimeException("KPI already submitted for this academic year and semester");
        }
        
        kpi.setUser(user);
        kpi.calculateTotalScore();
        return kpiRepository.save(kpi);
    }
    
    public KPI approveKPI(Long kpiId, String reviewerUsername, String comments) {
        KPI kpi = kpiRepository.findById(kpiId)
                .orElseThrow(() -> new RuntimeException("KPI not found"));
        
        User reviewer = userRepository.findByUsername(reviewerUsername)
                .orElseThrow(() -> new RuntimeException("Reviewer not found"));
        
        // Check if reviewer has appropriate role
        if (reviewer.getRole() != User.Role.HOD && reviewer.getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Insufficient privileges to approve KPI");
        }
        
        kpi.setStatus(KPI.Status.APPROVED);
        kpi.setReviewedBy(reviewer.getFirstName() + " " + reviewer.getLastName());
        kpi.setReviewComments(comments);
        
        return kpiRepository.save(kpi);
    }
    
    public KPI rejectKPI(Long kpiId, String reviewerUsername, String comments) {
        KPI kpi = kpiRepository.findById(kpiId)
                .orElseThrow(() -> new RuntimeException("KPI not found"));
        
        User reviewer = userRepository.findByUsername(reviewerUsername)
                .orElseThrow(() -> new RuntimeException("Reviewer not found"));
        
        // Check if reviewer has appropriate role
        if (reviewer.getRole() != User.Role.HOD && reviewer.getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Insufficient privileges to reject KPI");
        }
        
        kpi.setStatus(KPI.Status.REJECTED);
        kpi.setReviewedBy(reviewer.getFirstName() + " " + reviewer.getLastName());
        kpi.setReviewComments(comments);
        
        return kpiRepository.save(kpi);
    }
    
    public List<KPI> getKPIsByUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return kpiRepository.findByUserId(user.getId());
    }
    
    public List<KPI> getKPIsByDepartment(String department) {
        return kpiRepository.findByUserDepartment(department);
    }
    
    public List<KPI> getPendingKPIs() {
        return kpiRepository.findByStatus(KPI.Status.PENDING);
    }
    
    public List<KPI> getTopPerformers(String academicYear, String semester) {
        return kpiRepository.findTop10ByAcademicYearAndSemesterOrderByTotalScoreDesc(academicYear, semester);
    }
    
    public KPI getKPIById(Long id) {
        return kpiRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("KPI not found"));
    }
    
    public List<KPI> getKPIsByUserId(Long userId) {
        return kpiRepository.findByUserId(userId);
    }
}