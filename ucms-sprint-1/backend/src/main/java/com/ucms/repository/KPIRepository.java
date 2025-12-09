package com.ucms.repository;

import com.ucms.model.KPI;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface KPIRepository extends JpaRepository<KPI, Long> {
    
    List<KPI> findByUserId(Long userId);
    
    List<KPI> findByUserDepartment(String department);
    
    List<KPI> findByStatus(KPI.Status status);
    
    List<KPI> findByAcademicYearAndSemester(String academicYear, String semester);
    
    List<KPI> findByUserDepartmentAndAcademicYearAndSemester(String department, String academicYear, String semester);
    
    Optional<KPI> findByUserIdAndAcademicYearAndSemester(Long userId, String academicYear, String semester);
    
    List<KPI> findTop10ByAcademicYearAndSemesterOrderByTotalScoreDesc(String academicYear, String semester);
}