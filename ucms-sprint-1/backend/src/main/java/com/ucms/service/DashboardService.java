package com.ucms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ucms.model.User;
import com.ucms.model.KPI;
import com.ucms.model.Attendance;
import com.ucms.repository.UserRepository;
import java.util.Map;
import java.util.HashMap;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardService {
    
    @Autowired
    private AttendanceService attendanceService;
    
    @Autowired
    private FeeService feeService;
    
    @Autowired
    private KPIService kpiService;
    
    @Autowired
    private UserRepository userRepository;
    
    public Map<String, Object> getManagementDashboard() {
        Map<String, Object> dashboard = new HashMap<>();
        
        // Attendance summary
        Map<String, Object> attendanceSummary = attendanceService.getAttendanceSummary();
        dashboard.put("attendance", attendanceSummary);
        
        // Fee summary
        Map<String, Object> feeSummary = feeService.getFeeSummary();
        dashboard.put("fees", feeSummary);
        
        // KPI top performers
        List<KPI> topPerformers = kpiService.getTopPerformers("2024-25", "1");
        dashboard.put("topPerformers", topPerformers);
        
        // User statistics
        long totalStudents = userRepository.findByRole(User.Role.STUDENT).size();
        long totalFaculty = userRepository.findByRole(User.Role.FACULTY).size();
        long totalHODs = userRepository.findByRole(User.Role.HOD).size();
        
        dashboard.put("totalStudents", totalStudents);
        dashboard.put("totalFaculty", totalFaculty);
        dashboard.put("totalHODs", totalHODs);
        
        return dashboard;
    }
    
    public Map<String, Object> getHODDashboard(String department) {
        Map<String, Object> dashboard = new HashMap<>();
        
        // Department attendance
        List<Attendance> deptAttendance = attendanceService.getStudentAttendanceByDepartment(department);
        dashboard.put("departmentAttendance", deptAttendance);
        
        // Department KPIs
        List<KPI> deptKPIs = kpiService.getKPIsByDepartment(department);
        dashboard.put("departmentKPIs", deptKPIs);
        
        // Pending KPIs for approval
        List<KPI> pendingKPIs = kpiService.getPendingKPIs().stream()
                .filter(kpi -> department.equals(kpi.getUser().getDepartment()))
                .collect(Collectors.toList());
        dashboard.put("pendingKPIs", pendingKPIs);
        
        return dashboard;
    }
    
    public Map<String, Object> getFacultyDashboard(String username) {
        Map<String, Object> dashboard = new HashMap<>();
        
        // Personal KPIs
        List<KPI> personalKPIs = kpiService.getKPIsByUser(username);
        dashboard.put("myKPIs", personalKPIs);
        
        // Pending KPIs count
        long pendingCount = personalKPIs.stream()
                .filter(kpi -> kpi.getStatus() == KPI.Status.PENDING)
                .count();
        dashboard.put("pendingKPIsCount", pendingCount);
        
        return dashboard;
    }
    
    public Map<String, Object> getStudentDashboard(String username) {
        Map<String, Object> dashboard = new HashMap<>();
        
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        
        // Student attendance
        List<Attendance> studentAttendance = attendanceService.getStudentAttendanceToday();
        dashboard.put("myAttendance", studentAttendance);
        
        // Student fees
        List<Fee> studentFees = feeService.getStudentFees(student.getStudentId());
        dashboard.put("myFees", studentFees);
        
        return dashboard;
    }
}