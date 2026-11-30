
package com.hospital.hospitalmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "Patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer patientID;

    @NotBlank(message = "Patient name cannot be empty")
    @Column(nullable = false, length = 100)
    private String patientName;

    @NotNull(message = "Age is required")
    @Min(value = 0, message = "Age cannot be less than 0")
    @Max(value = 120, message = "Age cannot be greater than 120")
    @Column(nullable = false)
    private Integer age;

    @NotBlank(message = "Gender cannot be empty")
    @Column(nullable = false, length = 10)
    private String gender;

    @Column(nullable = false)
    private LocalDate admissionDate;

    private LocalTime admissionTime;

    @NotBlank(message = "Ailment cannot be empty")
    @Column(nullable = false, length = 255)
    private String ailment;

    @NotBlank(message = "Assigned doctor cannot be empty")
    @Column(nullable = false, length = 100)
    private String assignedDoctor;


    @PrePersist
    public void generateAdmissionDateTime() {

        if (admissionDate == null) {
            admissionDate = LocalDate.now();
        }

        if (admissionTime == null) {
            admissionTime = LocalTime.now().withNano(0);
        }
    }


    // Getters and Setters

    public Integer getPatientID() {
        return patientID;
    }

    public void setPatientID(Integer patientID) {
        this.patientID = patientID;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public LocalDate getAdmissionDate() {
        return admissionDate;
    }

    public void setAdmissionDate(LocalDate admissionDate) {
        this.admissionDate = admissionDate;
    }

    public LocalTime getAdmissionTime() {
        return admissionTime;
    }

    public void setAdmissionTime(LocalTime admissionTime) {
        this.admissionTime = admissionTime;
    }

    public String getAilment() {
        return ailment;
    }

    public void setAilment(String ailment) {
        this.ailment = ailment;
    }

    public String getAssignedDoctor() {
        return assignedDoctor;
    }

    public void setAssignedDoctor(String assignedDoctor) {
        this.assignedDoctor = assignedDoctor;
    }

}
