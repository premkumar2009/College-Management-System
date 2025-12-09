package com.ucms.controller;

import com.ucms.model.TrainingMaterial;
import com.ucms.service.TrainingMaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController
@RequestMapping("/api/materials")
@CrossOrigin(origins = "*")
public class TrainingMaterialController {
    
    @Autowired
    private TrainingMaterialService materialService;
    
    @PostMapping("/upload")
    public ResponseEntity<?> uploadMaterial(@RequestParam("file") MultipartFile file,
                                          @RequestParam("title") String title,
                                          @RequestParam("description") String description,
                                          @RequestParam("category") String category,
                                          @RequestParam("uploadedBy") String uploadedBy) {
        try {
            TrainingMaterial material = materialService.uploadMaterial(file, title, description, category, uploadedBy);
            return ResponseEntity.ok(material);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/list")
    public ResponseEntity<?> getAllMaterials() {
        try {
            List<TrainingMaterial> materials = materialService.getAllMaterials();
            return ResponseEntity.ok(materials);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<?> getMaterialsByCategory(@PathVariable String category) {
        try {
            List<TrainingMaterial> materials = materialService.getMaterialsByCategory(category);
            return ResponseEntity.ok(materials);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/download/{id}")
    public ResponseEntity<?> downloadMaterial(@PathVariable Long id) {
        try {
            byte[] fileData = materialService.downloadMaterial(id);
            return ResponseEntity.ok(fileData);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMaterial(@PathVariable Long id) {
        try {
            materialService.deleteMaterial(id);
            return ResponseEntity.ok("Material deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}