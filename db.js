const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_FILE = path.join(__dirname, '..', 'data', 'db.json');
const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');

// Ensure directories exist
if (!fs.existsSync(path.dirname(DB_FILE))) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Default data structure
const defaultData = {
  users: [
    { id: uuidv4(), email: "admin@foundationcrm.co.za", password: "$2a$10$YourHashedPasswordHere", name: "System Administrator", role: "System Administrator", initials: "SA", phone: "0710000000", status: "Active", last_login: null, created_at: new Date().toISOString() },
    { id: uuidv4(), email: "manager@foundationcrm.co.za", password: "$2a$10$YourHashedPasswordHere", name: "Foundation Manager", role: "Foundation Administrator", initials: "FM", phone: "0720000000", status: "Active", last_login: null, created_at: new Date().toISOString() },
    { id: uuidv4(), email: "outreach@foundationcrm.co.za", password: "$2a$10$YourHashedPasswordHere", name: "Outreach User", role: "Outreach User", initials: "OU", phone: "0730000000", status: "Active", last_login: null, created_at: new Date().toISOString() },
    { id: uuidv4(), email: "documents@foundationcrm.co.za", password: "$2a$10$YourHashedPasswordHere", name: "Document User", role: "Document User", initials: "DU", phone: "0740000000", status: "Active", last_login: null, created_at: new Date().toISOString() }
  ],
  patients: [],
  partners: [
    { id: uuidv4(), name: "Jenan Chetty Cataract Foundation", type: "Foundation", contact: "Dr. Jenan Chetty", phone: "031 000 1000", email: "info@jccf.org.za", address: "Durban", description: "Cataract surgery foundation", logo: null, active: true, patients_count: 0, created_at: new Date().toISOString() },
    { id: uuidv4(), name: "Ramakrishna Centre", type: "Religious organisation", contact: "Swami Vedanta", phone: "031 000 2000", email: "centre@ramakrishna.org.za", address: "Durban", description: "Spiritual and community centre", logo: null, active: true, patients_count: 0, created_at: new Date().toISOString() },
    { id: uuidv4(), name: "Corporate CSI", type: "Corporate CSI", contact: "CSR Manager", phone: "031 000 3000", email: "csi@corporate.co.za", address: "Durban", description: "Corporate social investment", logo: null, active: true, patients_count: 0, created_at: new Date().toISOString() },
    { id: uuidv4(), name: "Other Foundation", type: "Foundation", contact: "Foundation Rep", phone: "031 000 4000", email: "info@otherfoundation.org", address: "Durban", description: "Other foundation partner", logo: null, active: true, patients_count: 0, created_at: new Date().toISOString() }
  ],
  campaigns: [
    { id: uuidv4(), name: "Cataract Marathon June 2026", partner_id: null, start_date: "2026-06-01", end_date: "2026-06-30", location: "Durban", description: "Mass cataract surgery campaign", target_patients: 50, status: "Active", enrolled: 0, ready: 0, docs_outstanding: 0, consent_outstanding: 0, review_progress: 0, created_at: new Date().toISOString() }
  ],
  comments: [],
  documents: [],
  measurements: [],
  audit_logs: [],
  settings: {
    organisation_name: "Foundation Patient Management",
    email: "admin@foundationcrm.co.za",
    phone: "+27 31 000 0000",
    address: "Durban, South Africa",
    review_link: "https://g.page/r/ReviewLink",
    timezone: "Africa/Johannesburg",
    date_format: "DD/MM/YYYY",
    patient_number_prefix: "SIM",
    max_file_size: 10485760,
    allowed_formats: ["pdf", "jpg", "jpeg", "png"],
    default_review_message: "Hi [First Name], thank you for taking my call. We would appreciate it if you could leave us a review using the link below: [Review Link]. Thank you for your support.",
    max_contact_attempts: 3,
    days_between_attempts: 2,
    session_timeout: 30,
    failed_login_limit: 5
  }
};

function loadDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      // Ensure all collections exist
      if (!data.patients) data.patients = [];
      if (!data.comments) data.comments = [];
      if (!data.documents) data.documents = [];
      if (!data.measurements) data.measurements = [];
      if (!data.audit_logs) data.audit_logs = [];
      return data;
    }
  } catch (e) {
    console.error('Error loading DB:', e);
  }
  return JSON.parse(JSON.stringify(defaultData));
}

function saveDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (e) {
    console.error('Error saving DB:', e);
    return false;
  }
}

// CRUD helpers
function getAll(collection) {
  const db = loadDB();
  return db[collection] || [];
}

function getById(collection, id) {
  const db = loadDB();
  return (db[collection] || []).find(item => item.id === id);
}

function create(collection, data) {
  const db = loadDB();
  if (!db[collection]) db[collection] = [];
  const newItem = { ...data, id: data.id || uuidv4(), created_at: new Date().toISOString() };
  db[collection].push(newItem);
  saveDB(db);
  return newItem;
}

function update(collection, id, data) {
  const db = loadDB();
  if (!db[collection]) return null;
  const index = db[collection].findIndex(item => item.id === id);
  if (index === -1) return null;
  db[collection][index] = { ...db[collection][index], ...data, updated_at: new Date().toISOString() };
  saveDB(db);
  return db[collection][index];
}

function remove(collection, id) {
  const db = loadDB();
  if (!db[collection]) return false;
  const index = db[collection].findIndex(item => item.id === id);
  if (index === -1) return false;
  db[collection].splice(index, 1);
  saveDB(db);
  return true;
}

function query(collection, filterFn) {
  const db = loadDB();
  return (db[collection] || []).filter(filterFn);
}

function getSettings() {
  const db = loadDB();
  return db.settings;
}

function updateSettings(newSettings) {
  const db = loadDB();
  db.settings = { ...db.settings, ...newSettings };
  saveDB(db);
  return db.settings;
}

function addAuditLog(user, action, target, prevValue, newValue, ip) {
  const db = loadDB();
  if (!db.audit_logs) db.audit_logs = [];
  db.audit_logs.unshift({
    id: uuidv4(),
    user: user || "System",
    action,
    target: target || "",
    prev_value: prevValue || "",
    new_value: newValue || "",
    ip: ip || "",
    timestamp: new Date().toISOString()
  });
  // Keep only last 10000 logs
  if (db.audit_logs.length > 10000) {
    db.audit_logs = db.audit_logs.slice(0, 10000);
  }
  saveDB(db);
}

module.exports = {
  loadDB,
  saveDB,
  getAll,
  getById,
  create,
  update,
  remove,
  query,
  getSettings,
  updateSettings,
  addAuditLog,
  UPLOADS_DIR,
  DB_FILE
};