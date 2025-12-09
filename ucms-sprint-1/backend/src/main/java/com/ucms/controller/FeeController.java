package com.ucms.controller;

import com.ucms.model.Fee;
import com.ucms.service.FeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/fees")
@CrossOrigin(origins = "*")
public class FeeController {
    
    @Autowired
    private FeeService feeService;
    
    @GetMapping("/summary")
    public ResponseEntity<?> getFeeSummary() {
        try {
            Map<String, Object> summary = feeService.getFeeSummary();
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/student/{studentId}")
    public ResponseEntity<?> getStudentFees(@PathVariable String studentId) {
        try {
            List<Fee> fees = feeService.getStudentFees(studentId);
            return ResponseEntity.ok(fees);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/monthly")
    public ResponseEntity<?> getMonthlyCollection() {
        try {
            List<Fee> monthlyFees = feeService.getMonthlyCollection();
            return ResponseEntity.ok(monthlyFees);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}