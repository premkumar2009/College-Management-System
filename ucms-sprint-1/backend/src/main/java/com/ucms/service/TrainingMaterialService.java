package com.ucms.service;

import com.ucms.model.TrainingMaterial;
import com.ucms.repository.TrainingMaterialRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.Optional;

@Service
public class TrainingMaterialService {
    
    @Autowired
    private TrainingMaterialRepository materialRepository;
    
    @Autowired
    private CloudStorageService cloudStorageService;
    
    public TrainingMaterial uploadMaterial(MultipartFile file, String title, String description, 
                                         String category, String uploadedBy) {
        try {
            String fileUrl = cloudStorageService.uploadFile(file);
            
            TrainingMaterial material = new TrainingMaterial();
            material.setTitle(title);
            material.setDescription(description);
            material.setFileUrl(fileUrl);
            material.setFileName(file.getOriginalFilename());
            material.setFileSize(file.getSize());
            material.setCategory(category);
            material.setUploadedBy(uploadedBy);
            
            return materialRepository.save(material);
        } catch (Exception e) {
            throw new RuntimeException("Failed to upload material: " + e.getMessage());
        }
    }
    
    public List<TrainingMaterial> getAllMaterials() {
        return materialRepository.findByIsActiveTrue();
    }
    
    public List<TrainingMaterial> getMaterialsByCategory(String category) {
        return materialRepository.findByCategoryAndIsActiveTrue(category);
    }
    
    public Optional<TrainingMaterial> getMaterialById(Long id) {
        return materialRepository.findById(id);
    }
    
    public byte[] downloadMaterial(Long id) {
        TrainingMaterial material = materialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material not found"));
        
        material.setDownloadCount(material.getDownloadCount() + 1);
        materialRepository.save(material);
        
        return cloudStorageService.downloadFile(material.getFileUrl());
    }
    
    public void deleteMaterial(Long id) {
        TrainingMaterial material = materialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material not found"));
        
        material.setIsActive(false);
        materialRepository.save(material);
    }
}