package com.ucms.service;

import com.ucms.model.Fee;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
public class FeeService {
    
    @Autowired
    private FeeClient feeClient;
    
    public Map<String, Object> getFeeSummary() {
        List<Fee> todayFees = feeClient.getTodayCollection();
        List<Fee> monthlyFees = feeClient.getMonthlyCollection();
        
        BigDecimal todayCollection = todayFees.stream()
                .map(Fee::getPaidAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
                
        BigDecimal monthlyCollection = monthlyFees.stream()
                .map(Fee::getPaidAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
                
        long pendingCount = feeClient.getAllFees().stream()
                .filter(f -> "PENDING".equals(f.getPaymentStatus()))
                .count();
        
        Map<String, Object> summary = new HashMap<>();
        summary.put("todayCollection", todayCollection);
        summary.put("monthlyCollection", monthlyCollection);
        summary.put("pendingDuesCount", pendingCount);
        summary.put("todayTransactions", todayFees.size());
        
        return summary;
    }
    
    public List<Fee> getStudentFees(String studentId) {
        return feeClient.getStudentFees(studentId);
    }
    
    public List<Fee> getTodayCollection() {
        return feeClient.getTodayCollection();
    }
    
    public List<Fee> getMonthlyCollection() {
        return feeClient.getMonthlyCollection();
    }
}

@FeignClient(name = "fee-service", url = "${fee.api.url}")
interface FeeClient {
    
    @GetMapping("/fees/today")
    List<Fee> getTodayCollection();
    
    @GetMapping("/fees/monthly")
    List<Fee> getMonthlyCollection();
    
    @GetMapping("/fees/student/{studentId}")
    List<Fee> getStudentFees(@PathVariable("studentId") String studentId);
    
    @GetMapping("/fees")
    List<Fee> getAllFees();
}