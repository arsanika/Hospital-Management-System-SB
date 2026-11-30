
package com.hospital.service;

import com.hospital.hospitalmanagement.entity.Patient;
import com.hospital.repository.PatientRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }


    // Add Patient
    public Patient addPatient(Patient patient) {
        return patientRepository.save(patient);
    }


    // Get All Patients
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }


    // Get Patient By ID
    public Optional<Patient> getPatientById(Integer id) {
        return patientRepository.findById(id);
    }


    // Update Patient
    public Patient updatePatient(Integer id, Patient patient) {
        patient.setPatientID(id);
        return patientRepository.save(patient);
    }


    // Delete Patient
    public void deletePatient(Integer id) {
        patientRepository.deleteById(id);
    }


    // Search By Admission Date
    public List<Patient> getPatientsByDate(
            LocalDate start, LocalDate end) {
        return patientRepository.findByAdmissionDateBetween(start, end);
    }


    // Search By Ailment
    public List<Patient> getPatientsByAilment(String ailment) {
        return patientRepository.findByAilmentContainingIgnoreCase(ailment);
    }


    // Search By Doctor
    public List<Patient> getPatientsByDoctor(String doctor) {
        return patientRepository.findByAssignedDoctorIgnoreCase(doctor);
    }


    // Count Patients Grouped By Doctor
    public List<Object[]> getPatientCountByDoctor() {
        return patientRepository.countPatientsByDoctor();
    }

}
