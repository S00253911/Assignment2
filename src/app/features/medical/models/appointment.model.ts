import { Doctor } from "./doctor.model";
import { Patient } from "./patient.model";

export interface AppointmentModel {
}

export interface Appointment{
    _id: string;
    patient: Patient | null;
    doctor: Doctor | null; // These are the actual objects, not just ID's
    date: Date;
    time: string;
    reason: string;
}

export interface CreateAppointmentDto{
    patient: string; // These are ID's
    doctor: string;
    date: Date;
    time: string;
    reason: string;
}

export interface UpdateAppointmentDto{
    patient:string;
    doctor: string;
    date: Date;
    time: string;
    reason: string;
}