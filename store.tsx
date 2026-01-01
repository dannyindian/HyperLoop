
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  query, 
  serverTimestamp,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { auth, db } from './firebaseConfig';
import { Product, Order, Supplier, Employee, OrderStatus, InvoiceRecord, InvoiceType, ModuleDefinition, DynamicDocument } from './types';

export type Language = 'ENG' | 'HINDI' | 'CHINESE' | 'SPANISH' | 'FRENCH';
export type Theme = 'light' | 'dark' | 'midnight';

interface AppContextType {
  products: Product[];
  orders: Order[];
  suppliers: Supplier[];
  employees: Employee[];
  invoices: InvoiceRecord[];
  moduleDefinitions: ModuleDefinition[];
  recycleBin: {
    products: Product[];
    orders: Order[];
    suppliers: Supplier[];
    employees: Employee[];
    dynamic: Record<string, DynamicDocument[]>;
  };
  addProduct: (product: Omit<Product, 'id' | 'salesCount'>) => Promise<void>;
  addOrder: (order: Omit<Order, 'id'>) => Promise<void>;
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>;
  addSupplier: (supplier: Omit<Supplier, 'id'>) => Promise<void>;
  addEmployee: (employee: Omit<Employee, 'id'>) => Promise<void>;
  addInvoiceLog: (order: Order, type: InvoiceType) => Promise<void>;
  addModuleDefinition: (mod: Omit<ModuleDefinition, 'id' | 'createdAt'>) => Promise<void>;
  deleteModuleDefinition: (id: string) => Promise<void>;
  addDynamicData: (collectionName: string, data: any) => Promise<void>;
  updateDynamicData: (collectionName: string, id: string, data: any) => Promise<void>;
  softDelete: (type: string, id: string) => Promise<void>;
  restore: (type: string, id: string) => Promise<void>;
  permanentDelete: (type: string, id: string) => Promise<void>;
  isAuthenticated: boolean;
  currentUser: User | null;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  theme: Theme;
  setTheme: (t: Theme) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  connectionError: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children?: React.ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([]);
  const [moduleDefinitions, setModuleDefinitions] = useState<ModuleDefinition[]>([]);
  const [dynamicData, setDynamicData] = useState<Record<string, DynamicDocument[]>>({});
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [connectionError, setConnectionError] = useState(false);
  const [theme, setThemeState] = useState<Theme>('light');
  const [language, setLanguageState] = useState<Language>('ENG');

  useEffect(() => {
    // PRODUCTION FAIL-SAFE: If Firebase doesn't respond in 5s, stop the loading spinner
    // This prevents the "Infinite Blank Page" if the hosting blocks Firebase ports
    const connectionTimeout = setTimeout(() => {
      if (loading) {
        console.warn("Firebase connection timed out. Showing app in fallback/login mode.");
        setLoading(false);
        setConnectionError(true);
      }
    }, 5000);

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
      clearTimeout(connectionTimeout);
    }, (error) => {
      console.error("Auth Listener Error:", error);
      setLoading(false);
      setConnectionError(true);
    });

    // Subscriptions with safety error handling
    const unsubProducts = onSnapshot(query(collection(db, 'products')), 
      (snap) => setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product))),
      (err) => console.error("Products Sync Error:", err)
    );

    const unsubOrders = onSnapshot(query(collection(db, 'orders'), orderBy('date', 'desc')), 
      (snap) => setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() } as Order))),
      (err) => console.error("Orders Sync Error:", err)
    );

    const unsubSuppliers = onSnapshot(query(collection(db, 'suppliers')), 
      (snap) => setSuppliers(snap.docs.map(d => ({ id: d.id, ...d.data() } as Supplier))),
      (err) => console.error("Suppliers Sync Error:", err)
    );

    const unsubEmployees = onSnapshot(query(collection(db, 'employees')), 
      (snap) => setEmployees(snap.docs.map(d => ({ id: d.id, ...d.data() } as Employee))),
      (err) => console.error("Employees Sync Error:", err)
    );

    const unsubInvoices = onSnapshot(query(collection(db, 'invoices'), orderBy('generatedAt', 'desc')), 
      (snap) => setInvoices(snap.docs.map(d => ({ id: d.id, ...d.data() } as InvoiceRecord))),
      (err) => console.error("Invoices Sync Error:", err)
    );

    const unsubModules = onSnapshot(query(collection(db, 'module_definitions')), 
      (snap) => {
        const definitions = snap.docs.map(d => ({ id: d.id, ...d.data() } as ModuleDefinition));
        setModuleDefinitions(definitions);
        definitions.forEach(def => {
          onSnapshot(query(collection(db, def.name)), (dataSnap) => {
            setDynamicData(prev => ({
              ...prev,
              [def.name]: dataSnap.docs.map(d => ({ id: d.id, ...d.data() } as DynamicDocument))
            }));
          }, (err) => console.error(`Module ${def.name} Sync Error:`, err));
        });
      },
      (err) => console.error("Module Definitions Sync Error:", err)
    );

    return () => {
      unsubAuth(); unsubProducts(); unsubOrders(); unsubSuppliers(); unsubEmployees(); unsubInvoices(); unsubModules();
      clearTimeout(connectionTimeout);
    };
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      setConnectionError(true);
      throw e;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const addProduct = async (p: any) => {
    await addDoc(collection(db, 'products'), { 
      ...p, salesCount: 0, isDeleted: false, createdAt: serverTimestamp(), updatedAt: serverTimestamp() 
    });
  };

  const addOrder = async (o: any) => {
    const orderRef = await addDoc(collection(db, 'orders'), { 
      ...o, isDeleted: false, createdAt: serverTimestamp(), updatedAt: serverTimestamp() 
    });
    await addInvoiceLog({ id: orderRef.id, ...o } as Order, InvoiceType.ORIGINAL);
  };

  const addInvoiceLog = async (order: Order, type: InvoiceType) => {
    await addDoc(collection(db, 'invoices'), {
      orderId: order.id,
      orderNumber: order.orderNumber,
      clientName: order.clientName,
      amount: order.totalAmount,
      type: type,
      generatedAt: serverTimestamp()
    });
  };

  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    await updateDoc(doc(db, 'orders', id), { 
      status, updatedAt: serverTimestamp(), statusUpdatedAt: new Date().toISOString() 
    });
  };

  const addSupplier = async (s: any) => {
    await addDoc(collection(db, 'suppliers'), { ...s, isDeleted: false, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  };

  const addEmployee = async (emp: any) => {
    await addDoc(collection(db, 'employees'), { ...emp, isDeleted: false, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  };

  const addModuleDefinition = async (mod: any) => {
    await addDoc(collection(db, 'module_definitions'), {
      ...mod,
      createdAt: serverTimestamp()
    });
  };

  const deleteModuleDefinition = async (id: string) => {
    const def = moduleDefinitions.find(m => m.id === id);
    if (def?.isSystem) throw new Error("Cannot delete system modules");
    await deleteDoc(doc(db, 'module_definitions', id));
  };

  const addDynamicData = async (collectionName: string, data: any) => {
    await addDoc(collection(db, collectionName), {
      ...data,
      isDeleted: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  };

  const updateDynamicData = async (collectionName: string, id: string, data: any) => {
    await updateDoc(doc(db, collectionName, id), {
      ...data,
      updatedAt: serverTimestamp()
    });
  };

  const softDelete = async (type: string, id: string) => {
    const collectionName = type.endsWith('s') ? type : `${type}s`;
    await updateDoc(doc(db, collectionName, id), { 
      isDeleted: true, deletedAt: new Date().toISOString(), updatedAt: serverTimestamp()
    });
  };

  const restore = async (type: string, id: string) => {
    const collectionName = type.endsWith('s') ? type : `${type}s`;
    await updateDoc(doc(db, collectionName, id), { 
      isDeleted: false, deletedAt: null, updatedAt: serverTimestamp()
    });
  };

  const permanentDelete = async (type: string, id: string) => {
    const collectionName = type.endsWith('s') ? type : `${type}s`;
    await deleteDoc(doc(db, collectionName, id));
  };

  const setTheme = (t: Theme) => setThemeState(t);
  const setLanguage = (l: Language) => setLanguageState(l);

  const recycleBin = {
    products: products.filter(p => p.isDeleted),
    orders: orders.filter(o => o.isDeleted),
    suppliers: suppliers.filter(s => s.isDeleted),
    employees: employees.filter(e => e.isDeleted),
    dynamic: Object.keys(dynamicData).reduce((acc, key) => {
      acc[key] = dynamicData[key].filter(d => d.isDeleted);
      return acc;
    }, {} as Record<string, DynamicDocument[]>)
  };

  return (
    <AppContext.Provider value={{
      products: products.filter(p => !p.isDeleted),
      orders: orders.filter(o => !o.isDeleted),
      suppliers: suppliers.filter(s => !s.isDeleted),
      employees: employees.filter(e => !e.isDeleted),
      invoices,
      moduleDefinitions,
      recycleBin,
      addProduct, addOrder, updateOrderStatus, addSupplier, addEmployee, addInvoiceLog,
      addModuleDefinition, deleteModuleDefinition, addDynamicData, updateDynamicData,
      softDelete, restore, permanentDelete,
      isAuthenticated: !!currentUser, currentUser, login, logout, loading,
      theme, setTheme,
      language, setLanguage,
      connectionError
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
