import { createContext, useContext, useEffect, useState } from 'react';
import { hmsApi } from '../api/client';
import { useAuth } from './AuthContext';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_DEPARTMENTS,
  INITIAL_DOCTORS,
  INITIAL_INVOICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PATIENTS,
  INITIAL_RECORDS,
} from '../data/mockData';

const HospitalDataContext = createContext(null);

export function HospitalDataProvider({ children }) {
  const { authMode, isAuthenticated } = useAuth();
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [doctors, setDoctors] = useState(INITIAL_DOCTORS);
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  useEffect(() => {
    if (!isAuthenticated || authMode !== 'live') return;
    let active = true;

    async function hydrateFromBackend() {
      const results = await Promise.allSettled([
        hmsApi.departments.list(),
        hmsApi.doctors.list(),
        hmsApi.patients.list(),
        hmsApi.appointments.list(),
        hmsApi.records.list(),
        hmsApi.billing.list(),
        hmsApi.notifications.list(),
      ]);
      if (!active) return;

      const [deptRes, docRes, patRes, aptRes, recRes, invRes, notifRes] = results;
      if (deptRes.status === 'fulfilled' && Array.isArray(deptRes.value)) setDepartments(deptRes.value);
      if (docRes.status === 'fulfilled' && Array.isArray(docRes.value)) setDoctors(docRes.value);
      if (patRes.status === 'fulfilled' && Array.isArray(patRes.value)) setPatients(patRes.value);
      if (aptRes.status === 'fulfilled' && Array.isArray(aptRes.value)) setAppointments(aptRes.value);
      if (recRes.status === 'fulfilled' && Array.isArray(recRes.value)) setRecords(recRes.value);
      if (invRes.status === 'fulfilled' && Array.isArray(invRes.value)) setInvoices(invRes.value);
      if (notifRes.status === 'fulfilled' && Array.isArray(notifRes.value)) setNotifications(notifRes.value);
    }

    hydrateFromBackend();
    return () => {
      active = false;
    };
  }, [authMode, isAuthenticated]);

  const pushEvent = (topic, message, severity = 'info') => {
    const newEvt = {
      id: `EVT-${Math.floor(905 + Math.random() * 900)}`,
      topic,
      message,
      timestamp: 'Just now',
      severity,
    };
    setNotifications((prev) => [newEvt, ...prev].slice(0, 12));
  };

  const addDepartment = (dept) => {
    const newDept = {
      ...dept,
      id: `DEPT-0${departments.length + 1}`,
      doctorsCount: Number(dept.doctorsCount) || 1,
      activeBeds: Number(dept.activeBeds) || 10,
      status: 'ACTIVE',
    };
    setDepartments((prev) => [newDept, ...prev]);
    pushEvent('doctor.department.created', `Department "${newDept.name}" created in ${newDept.wing}.`, 'info');
    if (authMode === 'live') {
      hmsApi.departments
        .create({ ...dept, doctorsCount: Number(dept.doctorsCount) || 1, activeBeds: Number(dept.activeBeds) || 10 })
        .then((saved) => setDepartments((prev) => prev.map((d) => (d.id === newDept.id ? saved : d))))
        .catch(() => {});
    }
    return newDept;
  };

  const toggleDoctorAvailability = (doctorId) => {
    let nextAvailable = true;
    setDoctors((prev) =>
      prev.map((doc) => {
        if (doc.id !== doctorId) return doc;
        nextAvailable = !doc.available;
        const updated = { ...doc, available: nextAvailable };
        pushEvent(
          'doctor.schedule.updated',
          `${doc.name} marked as ${updated.available ? 'Available' : 'Unavailable'}.`,
          updated.available ? 'success' : 'warning'
        );
        return updated;
      })
    );
    if (authMode === 'live') {
      hmsApi.doctors.updateAvailability(doctorId, { available: nextAvailable }).catch(() => {});
    }
  };

  const updateDoctorSlots = (doctorId, days, slots) => {
    setDoctors((prev) =>
      prev.map((doc) => (doc.id === doctorId ? { ...doc, days, slots } : doc))
    );
    const target = doctors.find((d) => d.id === doctorId);
    if (target) {
      pushEvent('doctor.schedule.updated', `Updated schedule slots for ${target.name}.`, 'info');
    }
    if (authMode === 'live') {
      hmsApi.doctors.updateAvailability(doctorId, { days, slots }).catch(() => {});
    }
  };

  const registerPatientProfile = (profile) => {
    const exists = patients.some((p) => p.email.toLowerCase() === profile.email.toLowerCase());
    if (exists) return;
    const newPatient = {
      id: profile.id || `PAT-${Math.floor(210 + Math.random() * 700)}`,
      name: profile.name,
      email: profile.email,
      phone: profile.phone || '+91 90000 00000',
      age: Number(profile.age) || 26,
      gender: profile.gender || 'Not specified',
      bloodGroup: profile.bloodGroup || 'O+',
      allergies: profile.allergies || 'None',
      registeredDate: new Date().toISOString().slice(0, 10),
      lastVisit: '—',
      address: profile.address || 'Hyderabad',
    };
    setPatients((prev) => [newPatient, ...prev]);
    pushEvent('patient.registered', `Patient ${newPatient.name} (${newPatient.id}) registered.`, 'success');
    if (authMode === 'live') {
      hmsApi.patients.create(newPatient).catch(() => {});
    }
  };

  const bookAppointment = ({ patientId, patientName, doctorId, date, slot, reason }) => {
    const doctor = doctors.find((d) => d.id === doctorId);
    if (!doctor) return null;

    const newApt = {
      id: `APT-${Math.floor(410 + Math.random() * 500)}`,
      patientId,
      patientName,
      doctorId: doctor.id,
      doctorName: doctor.name,
      department: doctor.department,
      date,
      slot,
      reason,
      status: 'CONFIRMED',
      fee: doctor.consultationFee,
    };
    setAppointments((prev) => [newApt, ...prev]);

    const newInvoice = {
      id: `INV-${Math.floor(810 + Math.random() * 180)}`,
      appointmentId: newApt.id,
      patientId,
      patientName,
      doctorName: doctor.name,
      department: doctor.department,
      date,
      items: [{ label: `${doctor.department} Consultation`, amount: doctor.consultationFee }],
      total: doctor.consultationFee,
      status: 'PENDING',
      method: null,
      paidAt: null,
    };
    setInvoices((prev) => [newInvoice, ...prev]);

    pushEvent(
      'appointment.booked',
      `Appointment ${newApt.id} booked for ${patientName} with ${doctor.name} (${date}, ${slot}).`,
      'info'
    );
    pushEvent(
      'billing.invoice.generated',
      `Invoice ${newInvoice.id} (₹${newInvoice.total}) generated for ${newApt.id}.`,
      'warning'
    );

    if (authMode === 'live') {
      hmsApi.appointments
        .book({
          patientId,
          patientName,
          doctorId: doctor.id,
          doctorName: doctor.name,
          department: doctor.department,
          date,
          slot,
          reason,
          fee: doctor.consultationFee,
        })
        .then((saved) => {
          setAppointments((prev) => prev.map((a) => (a.id === newApt.id ? saved : a)));
          return hmsApi.billing.list();
        })
        .then((liveInvoices) => {
          if (Array.isArray(liveInvoices)) setInvoices(liveInvoices);
        })
        .catch(() => {});
    }
    return newApt;
  };

  const updateAppointmentStatus = (appointmentId, status) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status } : a))
    );
    pushEvent(
      'appointment.updated',
      `Appointment ${appointmentId} status changed to ${status}.`,
      status === 'CANCELLED' ? 'warning' : 'success'
    );
    if (authMode === 'live') {
      hmsApi.appointments.updateStatus(appointmentId, status).catch(() => {});
    }
  };

  const addMedicalRecord = (entry) => {
    const newRecord = {
      ...entry,
      id: `EMR-${Math.floor(310 + Math.random() * 600)}`,
      rxId: `RX-${Math.floor(210 + Math.random() * 600)}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setRecords((prev) => [newRecord, ...prev]);
    if (entry.appointmentId) {
      setAppointments((prev) =>
        prev.map((a) => (a.id === entry.appointmentId ? { ...a, status: 'COMPLETED' } : a))
      );
    }
    pushEvent(
      'prescription.issued',
      `Prescription ${newRecord.rxId} issued by ${newRecord.doctorName} for ${newRecord.patientName}.`,
      'success'
    );
    if (authMode === 'live') {
      hmsApi.records
        .create(entry)
        .then((saved) => setRecords((prev) => prev.map((r) => (r.id === newRecord.id ? saved : r))))
        .catch(() => {});
    }
    return newRecord;
  };

  const payInvoice = (invoiceId, method) => {
    const now = new Date();
    const stamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
    let targetInv = null;
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        targetInv = { ...inv, status: 'PAID', method, paidAt: stamp };
        return targetInv;
      })
    );
    if (targetInv) {
      pushEvent(
        'billing.payment.completed',
        `Invoice ${invoiceId} (₹${targetInv.total}) paid via ${method}.`,
        'success'
      );
    }
    if (authMode === 'live') {
      hmsApi.billing
        .pay(invoiceId, method)
        .then((saved) => setInvoices((prev) => prev.map((inv) => (inv.id === invoiceId ? saved : inv))))
        .catch(() => {});
    }
  };

  return (
    <HospitalDataContext.Provider
      value={{
        departments,
        doctors,
        patients,
        appointments,
        records,
        invoices,
        notifications,
        addDepartment,
        toggleDoctorAvailability,
        updateDoctorSlots,
        registerPatientProfile,
        bookAppointment,
        updateAppointmentStatus,
        addMedicalRecord,
        payInvoice,
      }}
    >
      {children}
    </HospitalDataContext.Provider>
  );
}

export function useHospitalData() {
  return useContext(HospitalDataContext);
}
