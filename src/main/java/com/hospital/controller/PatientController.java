
package com.hospital.controller;

import com.hospital.hospitalmanagement.entity.Patient;
import com.hospital.service.PatientService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    private final PatientService patientService;
    private final JdbcTemplate jdbcTemplate;

    public PatientController(
            PatientService patientService,
            JdbcTemplate jdbcTemplate) {

        this.patientService = patientService;
        this.jdbcTemplate = jdbcTemplate;
    }

    // Add Patient
    @PostMapping
    public ResponseEntity<Patient> addPatient(
            @Valid @RequestBody Patient patient) {

        Patient savedPatient = patientService.addPatient(patient);

        return new ResponseEntity<>(
                savedPatient,
                HttpStatus.CREATED
        );
    }

    // Get All Patients
    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {

        return ResponseEntity.ok(
                patientService.getAllPatients()
        );
    }

    // Get Patient By ID (Only numeric IDs)
    @GetMapping("/{id:\\d+}")
    public ResponseEntity<Patient> getPatientById(
            @PathVariable Integer id) {

        return patientService.getPatientById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Get Next Auto-Generated Patient ID
    @GetMapping("/next-id")
    public ResponseEntity<Integer> getNextPatientId() {

        Integer nextId = jdbcTemplate.queryForObject(
                "SELECT AUTO_INCREMENT FROM information_schema.TABLES " +
                "WHERE TABLE_SCHEMA = DATABASE() " +
                "AND TABLE_NAME = 'Patients'",
                Integer.class
        );

        return ResponseEntity.ok(
                nextId != null ? nextId : 1
        );
    }

    // Update Patient
    @PutMapping("/{id:\\d+}")
    public ResponseEntity<Patient> updatePatient(
            @PathVariable Integer id,
            @Valid @RequestBody Patient patient) {

        if (patientService.getPatientById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                patientService.updatePatient(id, patient)
        );
    }

    // Delete Patient
    @DeleteMapping("/{id:\\d+}")
    public ResponseEntity<Void> deletePatient(
            @PathVariable Integer id) {

        if (patientService.getPatientById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        patientService.deletePatient(id);

        return ResponseEntity.noContent().build();
    }

    // Search By Admission Date
    @GetMapping("/reports/admissions")
    public ResponseEntity<List<Patient>> getPatientsByDate(
            @RequestParam LocalDate start,
            @RequestParam LocalDate end) {

        return ResponseEntity.ok(
                patientService.getPatientsByDate(start, end)
        );
    }

    // Search By Ailment
    @GetMapping("/reports/ailment")
    public ResponseEntity<List<Patient>> getPatientsByAilment(
            @RequestParam String ailment) {

        return ResponseEntity.ok(
                patientService.getPatientsByAilment(ailment)
        );
    }

    // Search By Doctor
    @GetMapping("/reports/doctor")
    public ResponseEntity<List<Patient>> getPatientsByDoctor(
            @RequestParam String doctor) {

        return ResponseEntity.ok(
                patientService.getPatientsByDoctor(doctor)
        );
    }

    // Patient Count Grouped By Doctor
    @GetMapping("/reports/doctor-counts")
    public ResponseEntity<List<Object[]>> getPatientCountByDoctor() {

        return ResponseEntity.ok(
                patientService.getPatientCountByDoctor()
        );
    }
}
