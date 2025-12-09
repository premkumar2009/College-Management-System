package com.ucms.controller;

import com.ucms.model.Attendance;
import com.ucms.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {
    
    @Autowired
    private AttendanceService attendanceService;
    
    @GetMapping("/student/today")
    public ResponseEntity<?> getStudentAttendanceToday() {
        try {
            List<Attendance> attendance = attendanceService.getStudentAttendanceToday();
            return ResponseEntity.ok(attendance);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/faculty/today")
    public ResponseEntity<?> getFacultyAttendanceToday() {
        try {
            List<Attendance> attendance = attendanceService.getFacultyAttendanceToday();
            return ResponseEntity.ok(attendance);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/student/department/{departmentId}")
    public ResponseEntity<?> getStudentAttendanceByDepartment(@PathVariable String departmentId) {
        try {
            List<Attendance> attendance = attendanceService.getStudentAttendanceByDepartment(departmentId);
            return ResponseEntity.ok(attendance);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/faculty/department/{departmentId}")
    public ResponseEntity<?> getFacultyAttendanceByDepartment(@PathVariable String departmentId) {
        try {
            List<Attendance> attendance = attendanceService.getFacultyAttendanceByDepartment(departmentId);
            return ResponseEntity.ok(attendance);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/summary")
    public ResponseEntity<?> getAttendanceSummary() {
        try {
            Map<String, Object> summary = attendanceService.getAttendanceSummary();
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}