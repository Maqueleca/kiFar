"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { 
  Pharmacy, 
  Medicine, 
  PharmacyMedicine, 
  Reservation, 
  Prescription, 
  Employee, 
  User, 
  AuditLog, 
  Invoice,
  ReservationStatus,
  PharmacyStatus,
  PrescriptionStatus,
  StockMovementType,
  StockMovement,
  ToastNotification
} from "@/types";
import { 
  initialPharmacies, 
  initialMedicines, 
  initialPharmacyMedicines, 
  initialReservations, 
  initialPrescriptions, 
  initialEmployees, 
  initialUsers, 
  initialAuditLogs,
  initialStockMovements,
  initialInvoices
} from "@/data/mockData";
import { generateReservationCode } from "@/lib/utils";
import { composeInvoice, vatRateForMedicine, InvoiceComposeInput } from "@/lib/invoicing";

interface KiFarmaContextType {
  // State
  currentUser: User;
  activePharmacy: Pharmacy | null;
  pharmacies: Pharmacy[];
  medicines: Medicine[];
  pharmacyMedicines: PharmacyMedicine[];
  reservations: Reservation[];
  prescriptions: Prescription[];
  employees: Employee[];
  stockMovements: StockMovement[];
  invoices: Invoice[];
  users: User[];
  auditLogs: AuditLog[];
  toasts: ToastNotification[];
  isLoaded: boolean;

  // Actions
  switchUser: (userId: string) => void;
  switchPharmacy: (pharmacyId: string) => void;
  login: (identifier: string, password?: string) => { success: boolean; user?: User; error?: string };
  logout: () => void;
  registerClient: (data: { name: string; phone: string; email?: string; password?: string }) => { success: boolean; user?: User; error?: string };
  registerPharmacy: (data: { 
    name: string; 
    nif: string; 
    licenseNumber: string; 
    phone: string; 
    email: string; 
    province?: string;
    municipality: string; 
    address: string; 
    ownerName: string; 
    ownerPhone: string; 
    ownerEmail: string; 
    password?: string;
    description?: string;
  }) => { success: boolean; pharmacy?: Pharmacy; user?: User; error?: string };
  requestPasswordReset: (identifier: string) => { success: boolean; otpCode?: string; phone?: string; error?: string };
  resetPassword: (identifier: string, newPassword: string) => { success: boolean; error?: string };
  updateReservationStatus: (reservationId: string, status: ReservationStatus, rejectionReason?: string) => void;
  updatePrescriptionStatus: (prescriptionId: string, status: PrescriptionStatus, pharmacistNotes?: string, approvedMedicines?: any[]) => void;
  updateMedicineStock: (pharmacyId: string, medicineId: string, type: StockMovementType, quantity: number, reason: string) => void;
  savePharmacyMedicine: (item: Partial<PharmacyMedicine> & { medicineId: string; price: number; stock: number; minimumStock: number; batchNumber: string; expirationDate: string; pharmacyId?: string }) => void;
  saveMasterMedicine: (med: Partial<Medicine> & { name: string; activeIngredient: string; dosage: string; pharmaceuticalForm: string; category: any; manufacturer: string; description: string }) => Medicine;
  updatePharmacyStatus: (pharmacyId: string, status: PharmacyStatus, note?: string) => void;
  updatePharmacyProfile: (pharmacyData: Partial<Pharmacy> & { id: string }) => void;
  saveEmployee: (empData: Partial<Employee> & { name: string; email: string; phone: string; role: any; roleTitle: string }) => void;
  toggleUserStatus: (userId: string) => void;
  createInvoice: (input: InvoiceComposeInput) => Invoice | null;
  registerInvoicePayment: (invoiceId: string, amount: number, method?: Invoice["paymentMethod"]) => void;
  cancelInvoice: (invoiceId: string, reason?: string) => void;
  issueDraftInvoice: (invoiceId: string) => void;
  createCreditNote: (invoiceId: string) => Invoice | null;
  addToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  resetToDefaults: () => void;
}

const KiFarmaContext = createContext<KiFarmaContextType | undefined>(undefined);

const STORAGE_KEY = "kifarma_data_v1";

export function KiFarmaProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [currentUserId, setCurrentUserId] = useState<string>("usr-02"); // Dra. Teresa Van-Dúnem (Farmalife)
  const [activePharmacyId, setActivePharmacyId] = useState<string>("pharm-01");
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>(initialPharmacies);
  const [medicines, setMedicines] = useState<Medicine[]>(initialMedicines);
  const [pharmacyMedicines, setPharmacyMedicines] = useState<PharmacyMedicine[]>(initialPharmacyMedicines);
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(initialPrescriptions);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(initialStockMovements);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Carregar dados salvos no LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.pharmacies) setPharmacies(parsed.pharmacies);
        if (parsed.medicines) setMedicines(parsed.medicines);
        if (parsed.pharmacyMedicines) setPharmacyMedicines(parsed.pharmacyMedicines);
        if (parsed.reservations) setReservations(parsed.reservations);
        if (parsed.prescriptions) setPrescriptions(parsed.prescriptions);
        if (parsed.employees) setEmployees(parsed.employees);
        if (parsed.stockMovements) setStockMovements(parsed.stockMovements);
        if (parsed.users) setUsers(parsed.users);
        if (parsed.auditLogs) setAuditLogs(parsed.auditLogs);
        if (parsed.invoices) setInvoices(parsed.invoices);
        else setInvoices(initialInvoices);
        if (parsed.currentUserId) setCurrentUserId(parsed.currentUserId);
        if (parsed.activePharmacyId) setActivePharmacyId(parsed.activePharmacyId);
      }
    } catch (e) {
      console.error("Erro ao carregar dados do Ki-Farma do localStorage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Salvar no LocalStorage sempre que houver alterações
  useEffect(() => {
    if (!isLoaded) return;
    try {
      const dataToSave = {
        pharmacies,
        medicines,
        pharmacyMedicines,
        reservations,
        prescriptions,
        employees,
        stockMovements,
        users,
        auditLogs,
        invoices,
        currentUserId,
        activePharmacyId
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.error("Erro ao persistir dados no localStorage", e);
    }
  }, [
    isLoaded,
    pharmacies,
    medicines,
    pharmacyMedicines,
    reservations,
    prescriptions,
    employees,
    stockMovements,
    users,
    auditLogs,
    invoices,
    currentUserId,
    activePharmacyId
  ]);

  const currentUser = users.find(u => u.id === currentUserId) || users[0];
  const activePharmacy = pharmacies.find(p => p.id === activePharmacyId) || pharmacies[0] || null;

  // Gerenciador de Toasts
  const addToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, title, message, type, timestamp: new Date().toISOString() }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Login de Utilizador (Email ou Telefone Angolano)
  const login = (identifier: string, password?: string): { success: boolean; user?: User; error?: string } => {
    const cleanId = identifier.trim().toLowerCase();
    const user = users.find(u => 
      u.email.toLowerCase() === cleanId || 
      u.phone.replace(/\s+/g, '') === identifier.replace(/\s+/g, '') ||
      u.phone.includes(identifier.trim())
    );

    if (!user) {
      return { success: false, error: "Utilizador não encontrado com este email ou telefone." };
    }

    if (user.status === "BLOCKED") {
      return { success: false, error: "Esta conta está temporariamente bloqueada. Contacte a administração." };
    }

    setCurrentUserId(user.id);
    if (user.pharmacyId) {
      setActivePharmacyId(user.pharmacyId);
    }

    // Registo de auditoria de login
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      pharmacyId: user.pharmacyId,
      action: "USER_LOGIN",
      entity: "User",
      entityId: user.id,
      details: `Sessão iniciada com sucesso por ${user.name} (${user.role}).`,
      createdAt: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);

    addToast("Sessão Iniciada", `Bem-vindo de volta, ${user.name}!`, "success");
    return { success: true, user };
  };

  // Terminar Sessão / Logout
  const logout = () => {
    // Definir para o primeiro cliente padrão ou manter desautenticado
    addToast("Sessão Terminada", "Terminou a sua sessão no Ki-Farma com segurança.", "info");
  };

  // Registo de Novo Cliente
  const registerClient = (data: { name: string; phone: string; email?: string; password?: string }): { success: boolean; user?: User; error?: string } => {
    if (!data.name || !data.phone) {
      return { success: false, error: "Nome completo e número de telefone são obrigatórios." };
    }

    const phoneExists = users.some(u => u.phone.replace(/\s+/g, '') === data.phone.replace(/\s+/g, ''));
    if (phoneExists) {
      return { success: false, error: "Já existe uma conta registada com este número de telefone." };
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name,
      email: data.email || `${data.name.toLowerCase().replace(/\s+/g, '.')}@kifarma.ao`,
      phone: data.phone.startsWith("+244") ? data.phone : `+244 ${data.phone}`,
      role: "CLIENT",
      status: "ACTIVE",
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUserId(newUser.id);

    // Auditoria
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userId: newUser.id,
      userName: newUser.name,
      action: "CLIENT_REGISTERED",
      entity: "User",
      entityId: newUser.id,
      details: `Nova conta de cliente registada: ${newUser.name} (${newUser.phone}).`,
      createdAt: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);

    addToast("Conta Criada com Sucesso", `Bem-vindo ao Ki-Farma, ${newUser.name}!`, "success");
    return { success: true, user: newUser };
  };

  // Registo de Nova Farmácia (Homologação Pendente)
  const registerPharmacy = (data: { 
    name: string; 
    nif: string; 
    licenseNumber: string; 
    phone: string; 
    email: string; 
    province?: string;
    municipality: string; 
    address: string; 
    ownerName: string; 
    ownerPhone: string; 
    ownerEmail: string; 
    password?: string;
    description?: string;
  }): { success: boolean; pharmacy?: Pharmacy; user?: User; error?: string } => {
    if (!data.name || !data.nif || !data.licenseNumber || !data.ownerName) {
      return { success: false, error: "Preencha todos os campos obrigatórios e o alvará sanitário." };
    }

    const pharmId = `pharm-${Date.now()}`;
    const userId = `usr-${Date.now()}`;

    const newPharmacy: Pharmacy = {
      id: pharmId,
      name: data.name,
      nif: data.nif,
      description: data.description || "Farmácia homologada recentemente na rede Ki-Farma.",
      phone: data.phone.startsWith("+244") ? data.phone : `+244 ${data.phone}`,
      email: data.email,
      province: data.province || "Luanda",
      municipality: data.municipality || "Luanda",
      address: data.address,
      latitude: -8.8383,
      longitude: 13.2344,
      openingHours: "Seg - Sáb: 08:00 - 21:00",
      isOpenNow: false,
      rating: 5.0,
      totalReviews: 0,
      status: "PENDING", // Pendente de aprovação do Super Admin
      licenseNumber: data.licenseNumber,
      licenseDocumentUrl: "/docs/alvara_submetido.pdf",
      logoUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=150&auto=format&fit=crop&q=60",
      coverUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop&q=60",
      createdAt: new Date().toISOString()
    };

    const newOwnerUser: User = {
      id: userId,
      name: data.ownerName,
      email: data.ownerEmail || data.email,
      phone: data.ownerPhone.startsWith("+244") ? data.ownerPhone : `+244 ${data.ownerPhone}`,
      role: "PHARMACY_ADMIN",
      pharmacyId: pharmId,
      status: "ACTIVE",
      createdAt: new Date().toISOString()
    };

    setPharmacies(prev => [newPharmacy, ...prev]);
    setUsers(prev => [...prev, newOwnerUser]);
    setCurrentUserId(userId);
    setActivePharmacyId(pharmId);

    // Registo de auditoria
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userId: userId,
      userName: data.ownerName,
      pharmacyId: pharmId,
      pharmacyName: data.name,
      action: "PHARMACY_REGISTERED_PENDING",
      entity: "Pharmacy",
      entityId: pharmId,
      details: `Farmácia "${data.name}" (NIF: ${data.nif}) registada e a aguardar homologação pelo Super Admin.`,
      createdAt: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);

    addToast(
      "Registo Submetido", 
      `A farmácia "${data.name}" foi registada. O alvará está agora sob análise da equipa Ki-Farma.`, 
      "info"
    );

    return { success: true, pharmacy: newPharmacy, user: newOwnerUser };
  };

  // Simulação de Recuperação de Palavra-Passe com OTP por SMS
  const requestPasswordReset = (identifier: string): { success: boolean; otpCode?: string; phone?: string; error?: string } => {
    const cleanId = identifier.trim().toLowerCase();
    const user = users.find(u => 
      u.email.toLowerCase() === cleanId || 
      u.phone.replace(/\s+/g, '') === identifier.replace(/\s+/g, '') ||
      u.phone.includes(identifier.trim())
    );

    if (!user) {
      return { success: false, error: "Nenhuma conta associada a este contacto." };
    }

    const simulatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    addToast(
      "Código OTP Enviado", 
      `SMS simulado enviado para ${user.phone}: Código de verificação é ${simulatedOtp}`, 
      "info"
    );

    return { success: true, otpCode: simulatedOtp, phone: user.phone };
  };

  const resetPassword = (identifier: string, newPassword: string): { success: boolean; error?: string } => {
    addToast("Palavra-passe Atualizada", "A sua nova palavra-passe foi guardada com sucesso. Já pode iniciar sessão.", "success");
    return { success: true };
  };

  // Troca de Utilizador / Papel (Super Admin vs Farmácia)
  const switchUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    setCurrentUserId(userId);
    if (user.pharmacyId) {
      setActivePharmacyId(user.pharmacyId);
    }
    addToast("Perfil Alterado", `Agora a navegar como: ${user.name} (${user.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Farmácia'})`, "info");
  };

  const switchPharmacy = (pharmacyId: string) => {
    const pharm = pharmacies.find(p => p.id === pharmacyId);
    if (!pharm) return;
    setActivePharmacyId(pharmacyId);
    addToast("Farmácia Selecionada", `Unidade ativa: ${pharm.name}`, "info");
  };

  // Atualizar Estado da Reserva
  const updateReservationStatus = (reservationId: string, status: ReservationStatus, rejectionReason?: string) => {
    setReservations(prev => prev.map(res => {
      if (res.id === reservationId) {
        const updated = {
          ...res,
          status,
          rejectionReason: rejectionReason || res.rejectionReason,
          updatedAt: new Date().toISOString()
        };
        return updated;
      }
      return res;
    }));

    const res = reservations.find(r => r.id === reservationId);
    if (res) {
      // Registar Log de Auditoria
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        pharmacyId: res.pharmacyId,
        pharmacyName: res.pharmacyName,
        action: `RESERVATION_STATUS_${status}`,
        entity: "Reservation",
        entityId: reservationId,
        details: `Reserva ${res.code} de ${res.customerName} alterada para ${status}.`,
        createdAt: new Date().toISOString()
      };
      setAuditLogs(prev => [newLog, ...prev]);

      addToast(
        "Reserva Atualizada", 
        `A reserva ${res.code} foi marcada como: ${status}`,
        status === 'COMPLETED' ? 'success' : status === 'REJECTED' || status === 'CANCELLED' ? 'warning' : 'info'
      );

      if (status === "COMPLETED") {
        const pharmacy = pharmacies.find((p) => p.id === res.pharmacyId);
        if (pharmacy) {
          setInvoices((prev) => {
            if (prev.some((invoice) => invoice.reservationId === res.id && invoice.type === "FATURA" && invoice.status !== "CANCELLED")) {
              return prev;
            }
            const invoice = composeInvoice({
              existing: prev,
              pharmacy,
              issuedBy: currentUser.name,
              input: {
                type: "FATURA",
                source: "RESERVATION",
                status: "PAID",
                customerName: res.customerName,
                customerPhone: res.customerPhone,
                customerEmail: res.customerEmail,
                items: res.items.map((item) => ({
                  medicineId: item.medicineId,
                  description: `${item.medicineName} ${item.dosage}`,
                  quantity: item.quantity,
                  unitPrice: item.unitPrice,
                  vatRate: vatRateForMedicine(medicines.find((medicine) => medicine.id === item.medicineId)),
                })),
                paymentMethod: "Multicaixa",
                reservationId: res.id,
                notes: `Faturação automática da reserva ${res.code}.`,
                amountPaid: res.totalAmount,
              },
            });
            return [invoice, ...prev];
          });
        }
      }
    }
  };

  // Atualizar Estado da Receita Médica
  const updatePrescriptionStatus = (
    prescriptionId: string, 
    status: PrescriptionStatus, 
    pharmacistNotes?: string, 
    approvedMedicines?: any[]
  ) => {
    setPrescriptions(prev => prev.map(rx => {
      if (rx.id === prescriptionId) {
        return {
          ...rx,
          status,
          pharmacistNotes: pharmacistNotes !== undefined ? pharmacistNotes : rx.pharmacistNotes,
          reviewedBy: currentUser.name,
          approvedMedicines: approvedMedicines || rx.approvedMedicines,
          updatedAt: new Date().toISOString()
        };
      }
      return rx;
    }));

    const rx = prescriptions.find(r => r.id === prescriptionId);
    if (rx) {
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        pharmacyId: rx.pharmacyId,
        pharmacyName: rx.pharmacyName,
        action: `PRESCRIPTION_STATUS_${status}`,
        entity: "Prescription",
        entityId: prescriptionId,
        details: `Receita médica ${rx.code} avaliada por ${currentUser.name} como ${status}.`,
        createdAt: new Date().toISOString()
      };
      setAuditLogs(prev => [newLog, ...prev]);

      addToast("Receita Atualizada", `Receita ${rx.code} marcada como ${status}`, "success");

      if (status === "COMPLETED") {
        const items = approvedMedicines || rx.approvedMedicines;
        if (items?.length) {
        const pharmacy = pharmacies.find((p) => p.id === rx.pharmacyId);
        if (pharmacy) {
          setInvoices((prev) => {
            if (prev.some((invoice) => invoice.prescriptionId === rx.id && invoice.type === "FATURA" && invoice.status !== "CANCELLED")) {
              return prev;
            }
            const invoice = composeInvoice({
              existing: prev,
              pharmacy,
              issuedBy: currentUser.name,
              input: {
                type: "FATURA",
                source: "PRESCRIPTION",
                status: "PAID",
                customerName: rx.customerName,
                customerPhone: rx.customerPhone,
                items: items.map((item) => ({
                  medicineId: item.medicineId,
                  description: `${item.name} ${item.dosage}`,
                  quantity: item.quantity,
                  unitPrice: item.price,
                  vatRate: vatRateForMedicine(medicines.find((medicine) => medicine.id === item.medicineId)),
                })),
                paymentMethod: "Multicaixa",
                prescriptionId: rx.id,
                notes: `Faturação da receita ${rx.code}.`,
              },
            });
            return [invoice, ...prev];
          });
        }
        }
      }
    }
  };

  // Movimentação de Stock (Entrada, Saída, Ajuste)
  const updateMedicineStock = (
    pharmacyId: string, 
    medicineId: string, 
    type: StockMovementType, 
    qtyChange: number, 
    reason: string
  ) => {
    let medName = "";
    let prevStock = 0;
    let newStock = 0;

    setPharmacyMedicines(prev => prev.map(pm => {
      if (pm.pharmacyId === pharmacyId && pm.medicineId === medicineId) {
        const med = medicines.find(m => m.id === medicineId);
        medName = med ? med.name : "Medicamento";
        prevStock = pm.stock;
        
        let calculated = pm.stock;
        if (type === 'ENTRY') calculated += Math.abs(qtyChange);
        else if (type === 'EXIT') calculated = Math.max(0, calculated - Math.abs(qtyChange));
        else if (type === 'ADJUSTMENT') calculated = Math.max(0, qtyChange); // Valor absoluto ajustado

        newStock = calculated;
        const newStatus = calculated === 0 ? 'OUT_OF_STOCK' : 'AVAILABLE';

        return {
          ...pm,
          stock: calculated,
          status: newStatus
        };
      }
      return pm;
    }));

    // Registar movimento de inventário
    const movement: StockMovement = {
      id: `mov-${Date.now()}`,
      pharmacyId,
      medicineId,
      medicineName: medName,
      type,
      quantity: qtyChange,
      previousStock: prevStock,
      newStock: newStock,
      reason,
      performedBy: currentUser.name,
      createdAt: new Date().toISOString()
    };
    setStockMovements(prev => [movement, ...prev]);

    // Registar log de auditoria
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      pharmacyId,
      action: "STOCK_UPDATE",
      entity: "PharmacyMedicine",
      entityId: `${pharmacyId}-${medicineId}`,
      details: `Movimento de stock (${type}) para ${medName}: ${prevStock} ➔ ${newStock} unidades. Motivo: ${reason}`,
      createdAt: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);

    addToast("Stock Atualizado", `${medName}: Stock atualizado para ${newStock} un.`, "success");
  };

  // Adicionar ou Atualizar Medicamento no Inventário da Farmácia
  const savePharmacyMedicine = (
    item: Partial<PharmacyMedicine> & { 
      medicineId: string; 
      price: number; 
      stock: number; 
      minimumStock: number; 
      batchNumber: string; 
      expirationDate: string;
      pharmacyId?: string;
    }
  ) => {
    const targetPharmacyId = item.pharmacyId || activePharmacy?.id || "pharm-01";
    
    setPharmacyMedicines(prev => {
      const existsIndex = prev.findIndex(
        pm => pm.pharmacyId === targetPharmacyId && pm.medicineId === item.medicineId
      );

      const status = item.stock <= 0 ? 'OUT_OF_STOCK' : 'AVAILABLE';

      if (existsIndex >= 0) {
        const updated = [...prev];
        updated[existsIndex] = {
          ...updated[existsIndex],
          price: item.price,
          stock: item.stock,
          minimumStock: item.minimumStock,
          batchNumber: item.batchNumber,
          expirationDate: item.expirationDate,
          status
        };
        return updated;
      } else {
        const newRecord: PharmacyMedicine = {
          id: `pm-${Date.now()}`,
          pharmacyId: targetPharmacyId,
          medicineId: item.medicineId,
          price: item.price,
          stock: item.stock,
          minimumStock: item.minimumStock,
          batchNumber: item.batchNumber,
          expirationDate: item.expirationDate,
          status
        };
        return [...prev, newRecord];
      }
    });

    addToast("Catálogo Atualizado", "Medicamento e stock guardados com sucesso.", "success");
  };

  // Guardar Medicamento no Catálogo Geral Mestre
  const saveMasterMedicine = (
    medData: Partial<Medicine> & { 
      name: string; 
      activeIngredient: string; 
      dosage: string; 
      pharmaceuticalForm: string; 
      category: any; 
      manufacturer: string; 
      description: string;
    }
  ): Medicine => {
    if (medData.id) {
      setMedicines(prev => prev.map(m => m.id === medData.id ? { ...m, ...medData } as Medicine : m));
      addToast("Catálogo Mestre", `Medicamento "${medData.name}" atualizado.`, "success");
      return medData as Medicine;
    } else {
      const newMed: Medicine = {
        id: `med-${Date.now()}`,
        name: medData.name,
        activeIngredient: medData.activeIngredient,
        dosage: medData.dosage,
        pharmaceuticalForm: medData.pharmaceuticalForm,
        category: medData.category,
        manufacturer: medData.manufacturer,
        description: medData.description,
        prescriptionRequired: medData.prescriptionRequired || false,
        warnings: medData.warnings || "",
        image: medData.image || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=60"
      };
      setMedicines(prev => [...prev, newMed]);
      addToast("Catálogo Mestre", `Novo medicamento "${newMed.name}" adicionado ao Ki-Farma.`, "success");
      return newMed;
    }
  };

  // Super Admin: Aprovar, Suspender ou Rejeitar Farmácia
  const updatePharmacyStatus = (pharmacyId: string, status: PharmacyStatus, note?: string) => {
    setPharmacies(prev => prev.map(p => {
      if (p.id === pharmacyId) {
        return { ...p, status };
      }
      return p;
    }));

    const pharm = pharmacies.find(p => p.id === pharmacyId);
    if (pharm) {
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        pharmacyId,
        pharmacyName: pharm.name,
        action: `PHARMACY_STATUS_${status}`,
        entity: "Pharmacy",
        entityId: pharmacyId,
        details: `Farmácia "${pharm.name}" alterada para ${status}. ${note ? `Nota: ${note}` : ''}`,
        createdAt: new Date().toISOString()
      };
      setAuditLogs(prev => [newLog, ...prev]);
      addToast("Estado da Farmácia", `A farmácia "${pharm.name}" está agora: ${status}`, status === 'APPROVED' ? 'success' : 'warning');
    }
  };

  // Atualizar Perfil / Configurações da Farmácia
  const updatePharmacyProfile = (pharmacyData: Partial<Pharmacy> & { id: string }) => {
    setPharmacies(prev => prev.map(p => p.id === pharmacyData.id ? { ...p, ...pharmacyData } : p));
    addToast("Configurações Salvas", "Os dados da farmácia foram atualizados com sucesso.", "success");
  };

  // Gerir Funcionários da Farmácia
  const saveEmployee = (empData: Partial<Employee> & { name: string; email: string; phone: string; role: any; roleTitle: string }) => {
    if (empData.id) {
      setEmployees(prev => prev.map(e => e.id === empData.id ? { ...e, ...empData } as Employee : e));
      addToast("Equipa", `Funcionário ${empData.name} atualizado.`, "success");
    } else {
      const newEmp: Employee = {
        id: `emp-${Date.now()}`,
        pharmacyId: activePharmacy?.id || "pharm-01",
        name: empData.name,
        email: empData.email,
        phone: empData.phone,
        role: empData.role,
        roleTitle: empData.roleTitle,
        permissions: empData.permissions || ["VIEW_STOCK", "PROCESS_RESERVATIONS"],
        status: "ACTIVE",
        createdAt: new Date().toISOString()
      };
      setEmployees(prev => [...prev, newEmp]);
      addToast("Equipa", `Funcionário ${newEmp.name} adicionado com sucesso.`, "success");
    }
  };

  // Bloquear / Desbloquear Utilizador
  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const newStatus = u.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE';
        addToast("Utilizador", `Utilizador ${u.name} está agora ${newStatus === 'ACTIVE' ? 'Ativo' : 'Bloqueado'}.`, "info");
        return { ...u, status: newStatus };
      }
      return u;
    }));
  };

  const createInvoice = (input: InvoiceComposeInput): Invoice | null => {
    const pharmacy = pharmacies.find((p) => p.id === activePharmacyId) || activePharmacy;
    if (!pharmacy) {
      addToast("Faturação", "Seleccione uma farmácia activa para emitir documentos.", "error");
      return null;
    }
    if (!input.items.length) {
      addToast("Faturação", "Adicione pelo menos uma linha ao documento.", "warning");
      return null;
    }
    let created: Invoice | null = null;
    setInvoices((prev) => {
      created = composeInvoice({
        existing: prev,
        pharmacy,
        issuedBy: currentUser.name,
        input,
      });
      return [created, ...prev];
    });
    if (created) {
      const doc = created as Invoice;
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          userId: currentUser.id,
          userName: currentUser.name,
          pharmacyId: pharmacy.id,
          pharmacyName: pharmacy.name,
          action: `INVOICE_${doc.status}`,
          entity: "Invoice",
          entityId: doc.id,
          details: `${doc.code} emitida para ${doc.customerName} (${doc.totalAmount} Kz).`,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      addToast(
        doc.status === "DRAFT" ? "Rascunho guardado" : "Documento emitido",
        `${doc.code} · ${doc.customerName}`,
        "success",
      );
    }
    return created;
  };

  const registerInvoicePayment = (invoiceId: string, amount: number, method?: Invoice["paymentMethod"]) => {
    if (amount <= 0) return;
    setInvoices((prev) =>
      prev.map((invoice) => {
        if (invoice.id !== invoiceId || invoice.status === "CANCELLED" || invoice.type === "PROFORMA") return invoice;
        const paid = Math.min(invoice.totalAmount, invoice.amountPaid + amount);
        const now = new Date().toISOString();
        const status: Invoice["status"] =
          paid >= invoice.totalAmount ? "PAID" : paid > 0 ? "PARTIAL" : invoice.status;
        return {
          ...invoice,
          amountPaid: paid,
          paymentMethod: method || invoice.paymentMethod,
          status,
          paidAt: status === "PAID" ? now : invoice.paidAt,
          updatedAt: now,
        };
      }),
    );
    addToast("Recebimento", "Pagamento registado na tesouraria.", "success");
  };

  const cancelInvoice = (invoiceId: string, reason?: string) => {
    setInvoices((prev) =>
      prev.map((invoice) =>
        invoice.id === invoiceId
          ? {
              ...invoice,
              status: "CANCELLED",
              notes: [invoice.notes, reason ? `Anulação: ${reason}` : "Documento anulado."]
                .filter(Boolean)
                .join(" "),
              updatedAt: new Date().toISOString(),
            }
          : invoice,
      ),
    );
    addToast("Documento anulado", "O número da série foi preservado.", "warning");
  };

  const issueDraftInvoice = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((invoice) => {
        if (invoice.id !== invoiceId || invoice.status !== "DRAFT") return invoice;
        const now = new Date().toISOString();
        const paid =
          invoice.paymentMethod === "Crédito" ? invoice.amountPaid : invoice.totalAmount;
        const status: Invoice["status"] =
          invoice.type === "PROFORMA"
            ? "DRAFT"
            : paid >= invoice.totalAmount
              ? "PAID"
              : paid > 0
                ? "PARTIAL"
                : "ISSUED";
        return {
          ...invoice,
          status,
          amountPaid: invoice.type === "PROFORMA" ? 0 : paid,
          issuedAt: now,
          paidAt: status === "PAID" ? now : undefined,
          updatedAt: now,
        };
      }),
    );
    addToast("Emissão", "Rascunho convertido em documento oficial.", "success");
  };

  const createCreditNote = (invoiceId: string): Invoice | null => {
    const original = invoices.find((invoice) => invoice.id === invoiceId);
    const pharmacy = pharmacies.find((p) => p.id === original?.pharmacyId);
    if (!original || !pharmacy || original.type !== "FATURA" || original.status === "CANCELLED") {
      addToast("Nota de crédito", "Só é possível creditar uma fatura válida.", "warning");
      return null;
    }
    return createInvoice({
      type: "NOTA_CREDITO",
      source: "MANUAL",
      status: "ISSUED",
      customerName: original.customerName,
      customerNif: original.customerNif,
      customerPhone: original.customerPhone,
      customerEmail: original.customerEmail,
      items: original.items.map((item) => ({
        medicineId: item.medicineId,
        description: `Crédito: ${item.description}`,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        vatRate: item.vatRate,
      })),
      paymentMethod: original.paymentMethod,
      relatedInvoiceId: original.id,
      relatedInvoiceCode: original.code,
      notes: `Nota de crédito referente a ${original.code}.`,
    });
  };

  // Restaurar dados originais de fábrica
  const resetToDefaults = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
    setPharmacies(initialPharmacies);
    setMedicines(initialMedicines);
    setPharmacyMedicines(initialPharmacyMedicines);
    setReservations(initialReservations);
    setPrescriptions(initialPrescriptions);
    setEmployees(initialEmployees);
    setStockMovements(initialStockMovements);
    setUsers(initialUsers);
    setAuditLogs(initialAuditLogs);
    setInvoices(initialInvoices);
    setCurrentUserId("usr-02");
    setActivePharmacyId("pharm-01");
    addToast("Sistema Restaurado", "Todos os dados foram redefinidos para os valores de fábrica.", "info");
  };

  return (
    <KiFarmaContext.Provider
      value={{
        currentUser,
        activePharmacy,
        pharmacies,
        medicines,
        pharmacyMedicines,
        reservations,
        prescriptions,
        employees,
        stockMovements,
        invoices,
        users,
        auditLogs,
        toasts,
        isLoaded,
        switchUser,
        switchPharmacy,
        login,
        logout,
        registerClient,
        registerPharmacy,
        requestPasswordReset,
        resetPassword,
        updateReservationStatus,
        updatePrescriptionStatus,
        updateMedicineStock,
        savePharmacyMedicine,
        saveMasterMedicine,
        updatePharmacyStatus,
        updatePharmacyProfile,
        saveEmployee,
        toggleUserStatus,
        createInvoice,
        registerInvoicePayment,
        cancelInvoice,
        issueDraftInvoice,
        createCreditNote,
        addToast,
        removeToast,
        resetToDefaults
      }}
    >
      {children}
    </KiFarmaContext.Provider>
  );
}

export function useKiFarma() {
  const context = useContext(KiFarmaContext);
  if (!context) {
    throw new Error("useKiFarma deve ser usado dentro de um KiFarmaProvider");
  }
  return context;
}
