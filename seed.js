const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_FILE = path.join(__dirname, '..', 'data', 'db.json');

// Demo patients data
const demoPatients = [
  {patient_number:"SIM-001",first_name:"Asha",surname:"Naidoo",date_of_birth:"1968-04-01",gender:"Female",cellphone:"0710001001",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"19.5",patient_status:"Active",contact_status:"Contacted",notes:"",review_status:"Pending",documents_count:2,measurements_count:1},
  {patient_number:"SIM-002",first_name:"Sarisha",surname:"Moodley",date_of_birth:"1956-04-09",gender:"Female",cellphone:"0680001002",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"16.5",patient_status:"Active",contact_status:"Contacted",notes:"",review_status:"Pending",documents_count:1,measurements_count:1},
  {patient_number:"SIM-003",first_name:"Khadija",surname:"Essa",date_of_birth:"1973-08-28",gender:"Female",cellphone:"0680001003",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"23.5",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-004",first_name:"Gavin",surname:"Rajambal",date_of_birth:"1957-06-09",gender:"Male",cellphone:"0780001004",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"24.5",patient_status:"Active",contact_status:"Contacted",notes:"",review_status:"Pending",documents_count:2,measurements_count:1},
  {patient_number:"SIM-005",first_name:"Ramila",surname:"Beharry",date_of_birth:"1953-10-08",gender:"Female",cellphone:"0820001005",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"24.0",patient_status:"Active",contact_status:"Contacted",notes:"Alternative family contact available",review_status:"Pending",documents_count:1,measurements_count:1},
  {patient_number:"SIM-006",first_name:"Azhar",surname:"Hoosen",date_of_birth:"1981-12-07",gender:"Male",cellphone:"0720001006",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"23.5",patient_status:"Active",contact_status:"Contacted",notes:"",review_status:"Pending",documents_count:2,measurements_count:1},
  {patient_number:"SIM-007",first_name:"Francis",surname:"Paul",date_of_birth:"1944-11-05",gender:"Male",cellphone:"0720001007",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"21.5",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-008",first_name:"Roy",surname:"Chetty",date_of_birth:"1958-12-14",gender:"Male",cellphone:"0670001008",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"22.5",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-009",first_name:"Sarojini",surname:"Ramharak",date_of_birth:"1961-06-30",gender:"Female",cellphone:"0680001009",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"19.0",patient_status:"Active",contact_status:"Contacted",notes:"",review_status:"Pending",documents_count:2,measurements_count:1},
  {patient_number:"SIM-010",first_name:"Lutchmee",surname:"Moodley",date_of_birth:"1952-03-12",gender:"Female",cellphone:"0760001010",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"20.5",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-011",first_name:"Matthew",surname:"Moonsamy",date_of_birth:"1960-07-22",gender:"Male",cellphone:"0760001011",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"20.5",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-012",first_name:"Zohra",surname:"Mohideen",date_of_birth:"1955-02-11",gender:"Female",cellphone:"0840001012",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"22.5",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-013",first_name:"George",surname:"John",date_of_birth:"1952-12-18",gender:"Male",cellphone:"0710001013",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"23.5",patient_status:"Active",contact_status:"Contacted",notes:"",review_status:"Pending",documents_count:2,measurements_count:1},
  {patient_number:"SIM-014",first_name:"Alfred",surname:"Van Der Merwe",date_of_birth:"1963-08-23",gender:"Male",cellphone:"0730001014",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"21.0",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-015",first_name:"Fuzile",surname:"Ngcobo",date_of_birth:"1949-09-03",gender:"Male",cellphone:"0670001015",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"23.0",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-016",first_name:"Nancy",surname:"Naidoo",date_of_birth:"1952-04-10",gender:"Female",cellphone:"0730001016",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"23.5",patient_status:"Active",contact_status:"Contacted",notes:"",review_status:"Pending",documents_count:2,measurements_count:1},
  {patient_number:"SIM-017",first_name:"Samantha",surname:"Govender",date_of_birth:"1968-07-25",gender:"Female",cellphone:"0780001017",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"23.5",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-018",first_name:"Rekha",surname:"Ramlagan",date_of_birth:"1975-08-15",gender:"Female",cellphone:"0620001018",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"22.0",patient_status:"Active",contact_status:"No Answer",notes:"",review_status:"Not Contacted",documents_count:1,measurements_count:1},
  {patient_number:"SIM-019",first_name:"Lorraine",surname:"Koen",date_of_birth:"1944-07-22",gender:"Female",cellphone:"0790001019",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"22.5",patient_status:"Active",contact_status:"Callback Requested",notes:"Patient will call back",review_status:"Callback Scheduled",documents_count:1,measurements_count:1},
  {patient_number:"SIM-020",first_name:"Emily",surname:"Moloi",date_of_birth:"1953-12-26",gender:"Female",cellphone:"0810001020",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"23.5",patient_status:"Active",contact_status:"Contacted",notes:"Right eye previously completed; left eye required",review_status:"Pending",documents_count:2,measurements_count:1},
  {patient_number:"SIM-S01",first_name:"Patricia",surname:"George",date_of_birth:"1946-02-09",gender:"Female",cellphone:"0830001021",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"22.5",patient_status:"Standby",contact_status:"Not Contacted",notes:"",review_status:"Not Contacted",documents_count:0,measurements_count:0},
  {patient_number:"SIM-S02",first_name:"Gerald",surname:"David",date_of_birth:"1963-02-28",gender:"Male",cellphone:"0780001022",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Left",iol_power:"21.5",patient_status:"Standby",contact_status:"Not Contacted",notes:"",review_status:"Not Contacted",documents_count:0,measurements_count:0},
  {patient_number:"SIM-S03",first_name:"Lalitha",surname:"Sewpersad",date_of_birth:"1963-10-02",gender:"Female",cellphone:"0600001023",partner:"JCCF",campaign:"Cataract Marathon June 2026",consent:"Yes",eye:"Right",iol_power:"23.5",patient_status:"Standby",contact_status:"Not Contacted",notes:"",review_status:"Not Contacted",documents_count:0,measurements_count:0}
];

function seed() {
  // Delete existing database to start fresh
  if (fs.existsSync(DB_FILE)) {
    fs.unlinkSync(DB_FILE);
    console.log('Deleted old database');
  }

  // Ensure data directory exists
  const dataDir = path.dirname(DB_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Create fresh database with default structure
  const db = {
    users: [
      { id: uuidv4(), email: "admin@foundationcrm.co.za", password: "$2a$10$demo", name: "System Administrator", role: "System Administrator", initials: "SA", phone: "0710000000", status: "Active", last_login: null, created_at: new Date().toISOString() },
      { id: uuidv4(), email: "manager@foundationcrm.co.za", password: "$2a$10$demo", name: "Foundation Manager", role: "Foundation Administrator", initials: "FM", phone: "0720000000", status: "Active", last_login: null, created_at: new Date().toISOString() },
      { id: uuidv4(), email: "outreach@foundationcrm.co.za", password: "$2a$10$demo", name: "Outreach User", role: "Outreach User", initials: "OU", phone: "0730000000", status: "Active", last_login: null, created_at: new Date().toISOString() },
      { id: uuidv4(), email: "documents@foundationcrm.co.za", password: "$2a$10$demo", name: "Document User", role: "Document User", initials: "DU", phone: "0740000000", status: "Active", last_login: null, created_at: new Date().toISOString() }
    ],
    patients: [],
    partners: [
      { id: uuidv4(), name: "Jenan Chetty Cataract Foundation", type: "Foundation", contact: "Dr. Jenan Chetty", phone: "031 000 1000", email: "info@jccf.org.za", address: "Durban", description: "Cataract surgery foundation", logo: null, active: true, patients_count: 23, created_at: new Date().toISOString() },
      { id: uuidv4(), name: "Ramakrishna Centre", type: "Religious organisation", contact: "Swami Vedanta", phone: "031 000 2000", email: "centre@ramakrishna.org.za", address: "Durban", description: "Spiritual and community centre", logo: null, active: true, patients_count: 0, created_at: new Date().toISOString() },
      { id: uuidv4(), name: "Corporate CSI", type: "Corporate CSI", contact: "CSR Manager", phone: "031 000 3000", email: "csi@corporate.co.za", address: "Durban", description: "Corporate social investment", logo: null, active: true, patients_count: 0, created_at: new Date().toISOString() },
      { id: uuidv4(), name: "Other Foundation", type: "Foundation", contact: "Foundation Rep", phone: "031 000 4000", email: "info@otherfoundation.org", address: "Durban", description: "Other foundation partner", logo: null, active: true, patients_count: 0, created_at: new Date().toISOString() }
    ],
    campaigns: [
      { id: uuidv4(), name: "Cataract Marathon June 2026", partner_id: null, start_date: "2026-06-01", end_date: "2026-06-30", location: "Durban", description: "Mass cataract surgery campaign", target_patients: 50, status: "Active", enrolled: 23, ready: 20, docs_outstanding: 3, consent_outstanding: 0, review_progress: 0, created_at: new Date().toISOString() }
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

  // Add all demo patients
  demoPatients.forEach(p => {
    const patient = { ...p, id: uuidv4(), created_at: new Date().toISOString() };
    db.patients.push(patient);
  });

  // Save the database
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));

  console.log('Database seeded with ' + db.patients.length + ' patients');
  console.log('Database file created at: ' + DB_FILE);
}

// Run immediately
seed();
console.log('Seed complete!');
