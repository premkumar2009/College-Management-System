package com.ucms.service;

import com.ucms.model.Attendance;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
public class AttendanceService {
    
    @Autowired
    private StudentAttendanceClient studentAttendanceClient;
    
    @Autowired
    private FacultyAttendanceClient facultyAttendanceClient;
    
    public List<Attendance> getStudentAttendanceToday() {
        return studentAttendanceClient.getTodayAttendance();
    }
    
    public List<Attendance> getFacultyAttendanceToday() {
        return facultyAttendanceClient.getTodayAttendance();
    }
    
    public List<Attendance> getStudentAttendanceByDepartment(String departmentId) {
        return studentAttendanceClient.getDepartmentAttendance(departmentId);
    }
    
    public List<Attendance> getFacultyAttendanceByDepartment(String departmentId) {
        return facultyAttendanceClient.getDepartmentAttendance(departmentId);
    }
    
    public Map<String, Object> getAttendanceSummary() {
        List<Attendance> studentAttendance = getStudentAttendanceToday();
        List<Attendance> facultyAttendance = getFacultyAttendanceToday();
        
        long studentsPresent = studentAttendance.stream()
                .filter(a -> "PRESENT".equals(a.getStatus()))
                .count();
        long studentsAbsent = studentAttendance.stream()
                .filter(a -> "ABSENT".equals(a.getStatus()))
                .count();
                
        long facultyPresent = facultyAttendance.stream()
                .filter(a -> "PRESENT".equals(a.getStatus()))
                .count();
        long facultyAbsent = facultyAttendance.stream()
                .filter(a -> "ABSENT".equals(a.getStatus()))
                .count();
        
        Map<String, Object> summary = new HashMap<>();
        summary.put("totalStudentsPresent", studentsPresent);
        summary.put("totalStudentsAbsent", studentsAbsent);
        summary.put("totalFacultyPresent", facultyPresent);
        summary.put("totalFacultyAbsent", facultyAbsent);
        summary.put("totalStudents", studentAttendance.size());
        summary.put("totalFaculty", facultyAttendance.size());
        
        return summary;
    }
}

@FeignClient(name = "student-attendance", url = "${attendance.student.api.url}")
interface StudentAttendanceClient {
    
    @GetMapping("/attendance/today")
    List<Attendance> getTodayAttendance();
    
    @GetMapping("/attendance/department/{departmentId}")
    List<Attendance> getDepartmentAttendance(@PathVariable("departmentId") String departmentId);
}

@FeignClient(name = "faculty-attendance", url = "${attendance.faculty.api.url}")
interface FacultyAttendanceClient {
    
    @GetMapping("/attendance/today")
    List<Attendance> getTodayAttendance();
    
    @GetMapping("/attendance/department/{departmentId}")
    List<Attendance> getDepartmentAttendance(@PathVariable("departmentId") String departmentId);
}