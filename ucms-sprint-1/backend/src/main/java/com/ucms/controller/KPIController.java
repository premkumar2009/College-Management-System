package com.ucms.controller;

import com.ucms.model.KPI;
import com.ucms.service.KPIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/kpi")
@CrossOrigin(origins = "*")
public class KPIController {
    
    @Autowired
    private KPIService kpiService;
    
    @PostMapping("/submit")
    public ResponseEntity<?> submitKPI(@RequestBody KPI kpi, 
                                     @RequestHeader("Authorization") String token) {
        try {
            String username = extractUsernameFromToken(token);
            KPI submittedKPI = kpiService.submitKPI(kpi, username);
            return ResponseEntity.ok(submittedKPI);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @PostMapping("/approve/{kpiId}")
    public ResponseEntity<?> approveKPI(@PathVariable Long kpiId,
                                      @RequestBody Map<String, String> approvalData,
                                      @RequestHeader("Authorization") String token) {
        try {
            String username = extractUsernameFromToken(token);
            String comments = approvalData.get("comments");
            KPI approvedKPI = kpiService.approveKPI(kpiId, username, comments);
            return ResponseEntity.ok(approvedKPI);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @PostMapping("/reject/{kpiId}")
    public ResponseEntity<?> rejectKPI(@PathVariable Long kpiId,
                                     @RequestBody Map<String, String> rejectionData,
                                     @RequestHeader("Authorization") String token) {
        try {
            String username = extractUsernameFromToken(token);
            String comments = rejectionData.get("comments");
            KPI rejectedKPI = kpiService.rejectKPI(kpiId, username, comments);
            return ResponseEntity.ok(rejectedKPI);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/faculty/{facultyId}")
    public ResponseEntity<?> getFacultyKPIs(@PathVariable Long facultyId) {
        try {
            List<KPI> kpis = kpiService.getKPIsByUserId(facultyId);
            return ResponseEntity.ok(kpis);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/my-kpi")
    public ResponseEntity<?> getMyKPIs(@RequestHeader("Authorization") String token) {
        try {
            String username = extractUsernameFromToken(token);
            List<KPI> kpis = kpiService.getKPIsByUser(username);
            return ResponseEntity.ok(kpis);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/pending")
    public ResponseEntity<?> getPendingKPIs() {
        try {
            List<KPI> pendingKPIs = kpiService.getPendingKPIs();
            return ResponseEntity.ok(pendingKPIs);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/summary")
    public ResponseEntity<?> getKPISummary() {
        try {
            Map<String, Object> summary = new HashMap<>();
            List<KPI> topPerformers = kpiService.getTopPerformers("2024-25", "1");
            summary.put("topPerformers", topPerformers);
            summary.put("totalSubmitted", kpiService.getKPIsByUserId(1L).size()); // Placeholder
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/{kpiId}")
    public ResponseEntity<?> getKPIById(@PathVariable Long kpiId) {
        try {
            KPI kpi = kpiService.getKPIById(kpiId);
            return ResponseEntity.ok(kpi);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    private String extractUsernameFromToken(String token) {
        if (token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        // In a real implementation, you would validate the token here
        // For now, return a placeholder
        return "faculty1";
    }
}