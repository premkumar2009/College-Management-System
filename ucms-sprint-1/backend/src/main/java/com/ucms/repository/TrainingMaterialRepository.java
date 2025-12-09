package com.ucms.repository;

import com.ucms.model.TrainingMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TrainingMaterialRepository extends JpaRepository<TrainingMaterial, Long> {
    
    List<TrainingMaterial> findByCategory(String category);
    
    List<TrainingMaterial> findByIsActiveTrue();
    
    List<TrainingMaterial> findByUploadedBy(String uploadedBy);
    
    List<TrainingMaterial> findByCategoryAndIsActiveTrue(String category);
}