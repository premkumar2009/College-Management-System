package com.ucms.controller;

import com.ucms.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {
    
    @Autowired
    private DashboardService dashboardService;
    
    @GetMapping("/overview")
    public ResponseEntity<?> getManagementDashboard() {
        try {
            Map<String, Object> dashboard = dashboardService.getManagementDashboard();
            return ResponseEntity.ok(dashboard);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/department")
    public ResponseEntity<?> getHODDashboard(@RequestParam String department) {
        try {
            Map<String, Object> dashboard = dashboardService.getHODDashboard(department);
            return ResponseEntity.ok(dashboard);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/my-kpi")
    public ResponseEntity<?> getFacultyDashboard(@RequestHeader("Authorization") String token) {
        try {
            String username = extractUsernameFromToken(token);
            Map<String, Object> dashboard = dashboardService.getFacultyDashboard(username);
            return ResponseEntity.ok(dashboard);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/my-attendance")
    public ResponseEntity<?> getStudentDashboard(@RequestHeader("Authorization") String token) {
        try {
            String username = extractUsernameFromToken(token);
            Map<String, Object> dashboard = dashboardService.getStudentDashboard(username);
            return ResponseEntity.ok(dashboard);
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
        return "user1";
    }
}