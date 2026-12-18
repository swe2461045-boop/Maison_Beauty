import { createContext, useContext, useMemo, useState } from 'react';

// Lab 13: Authentication Context ашиглан хэрэглэгчийн нэвтрэлтийг удирдана.
const AuthContext = createContext(null);
const STORAGE_USERS = 'mb-auth-users';
const STORAGE_USER = 'mb-auth-current-user';
const DEMO_USERS = [
  { id: 'admin-1', name: 'Салоны админ', email: 'admin@maison.mn', password: '123456', role: 'admin', phone: '77001122' },
  { id: 'staff-1', name: 'Салоны ажилтан', email: 'staff@maison.mn', password: '123456', role: 'staff', phone: '99112233' },
  { id: 'customer-1', name: 'Туршилтын үйлчлүүлэгч', email: 'customer@maison.mn', password: '123456', role: 'customer', phone: '88112233' },
];
function readStorage(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = readStorage(STORAGE_USERS, []);
    const extras = Array.isArray(saved) ? saved : [];
    const normalized = extras.map(item => ({ ...item, email: String(item.email || '').trim().toLowerCase() }));
    return [...DEMO_USERS.map(d => normalized.find(u => u.email === d.email.toLowerCase()) || d), ...normalized.filter(u => !DEMO_USERS.some(d => d.email.toLowerCase() === u.email))];
  });
  const [user, setUser] = useState(() => readStorage(STORAGE_USER, null));

  const register = ({ name, email, password, phone }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some(item => item.email.toLowerCase() === normalizedEmail))
      return { success: false, message: 'Энэ имэйлээр бүртгэл үүссэн байна.' };
    const created = { id: `user-${Date.now()}`, name: name.trim(), email: normalizedEmail, password, phone: phone.trim(), role: 'customer' };
    const updated = [...users, created];
    try { localStorage.setItem(STORAGE_USERS, JSON.stringify(updated)); } catch { return { success: false, message: 'Хадгалах боломжгүй байна. Browser storage тохиргоогоо шалгана уу.' }; }
    setUsers(updated);
    return { success: true, message: 'Бүртгэл амжилттай үүслээ. Нэвтэрч орно уу.' };
  };

  const updateUser = (id, changes) => {
    const normalizedEmail = changes.email ? changes.email.trim().toLowerCase() : '';
    if (normalizedEmail && users.some(item => item.id !== id && item.email.toLowerCase() === normalizedEmail)) {
      return { success: false, message: 'Энэ имэйл өөр хэрэглэгчид бүртгэлтэй байна.' };
    }
    const safeChanges = { ...changes };
    if (normalizedEmail) safeChanges.email = normalizedEmail;
    const updated = users.map(item => item.id === id ? { ...item, ...safeChanges } : item);
    const nextUser = user?.id === id ? { ...user, ...safeChanges } : user;
    try {
      localStorage.setItem(STORAGE_USERS, JSON.stringify(updated));
      if (nextUser) localStorage.setItem(STORAGE_USER, JSON.stringify(nextUser));
    } catch {
      return { success: false, message: 'Мэдээлэл хадгалагдсангүй. Browser storage-ийн зай, тохиргоог шалгана уу.' };
    }
    setUsers(updated);
    if (user?.id === id) setUser(nextUser);
    return { success: true };
  };

  const createStaff = ({ name, email, phone, password, specialty, experience, bio }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some(item => item.email.toLowerCase() === normalizedEmail)) return { success: false, message: 'Энэ имэйл бүртгэлтэй байна.' };
    const created = { id: `staff-${Date.now()}`, name: name.trim(), email: normalizedEmail, phone: phone.trim(), password, role: 'staff', specialty: specialty.trim(), experience: experience.trim(), bio: bio.trim(), active: true };
    const updated = [...users, created];
    try { localStorage.setItem(STORAGE_USERS, JSON.stringify(updated)); } catch { return { success: false, message: 'Ажилтан хадгалагдсангүй.' }; }
    setUsers(updated);
    return { success: true, user: created };
  };

  const login = (email, password) => {
    const found = users.find(item => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password);
    if (!found) return { success: false, message: 'Имэйл эсвэл нууц үг буруу байна.' };
    if (found.active === false) return { success: false, message: 'Таны эрх идэвхгүй байна. Админтай холбогдоно уу.' };
    const sessionUser = { id: found.id, name: found.name, email: found.email, phone: found.phone || '', role: found.role };
    setUser(sessionUser);
    localStorage.setItem(STORAGE_USER, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  };

  const logout = () => { setUser(null); localStorage.removeItem(STORAGE_USER); };
  const value = useMemo(() => ({ users, user, register, login, logout, updateUser, createStaff, isAuthenticated: Boolean(user) }), [users, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth нь AuthProvider дотор ашиглагдах ёстой.');
  return context;
}
