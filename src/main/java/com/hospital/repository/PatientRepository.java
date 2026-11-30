
package com.hospital.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.hospital.hospitalmanagement.entity.Patient;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Integer> {

    List<Patient> findByAdmissionDateBetween(
            LocalDate startDate, LocalDate endDate);

    List<Patient> findByAilmentContainingIgnoreCase(String ailment);

    List<Patient> findByAssignedDoctorIgnoreCase(String doctorName);

    // Count patients grouped by doctor
    @Query("SELECT p.assignedDoctor, COUNT(p) FROM Patient p GROUP BY p.assignedDoctor")
    List<Object[]> countPatientsByDoctor();

}
