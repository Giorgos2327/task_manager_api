# Task & Team Manager API

Backend API για διαχείριση ομάδων, projects και tasks.  
Το project είναι υλοποιημένο με **NestJS**, **TypeORM** και **PostgreSQL** και χρησιμοποιείται από την Flutter εφαρμογή `task_team_manager`.

---

## 🚀 Περιγραφή

Το Task & Team Manager API αποτελεί το backend της εφαρμογής και είναι υπεύθυνο για όλη τη λογική, την αποθήκευση δεδομένων και τον έλεγχο πρόσβασης των χρηστών.

Το API επιτρέπει σε χρήστες να δημιουργούν ομάδες (teams), να προσκαλούν άλλα μέλη μέσω email και να οργανώνουν τη δουλειά τους σε projects και tasks. Κάθε ομάδα μπορεί να έχει managers (MANAGER) και απλά μέλη (MEMBER), ενώ όλοι οι κανόνες πρόσβασης και δικαιωμάτων εφαρμόζονται αυστηράς από το backend.

Η εφαρμογή ακολουθεί REST αρχιτεκτονική και όλα τα authorization checks υλοποιούνται στο service layer, ώστε οι controllers να παραμένουν απλοί και καθαροί.

---

## 🧱 Τεχνολογίες

- **NestJS** για τη δομή και το dependency injection
- **TypeORM** για τη διαχείριση της βάσης δεδομένων
- **PostgreSQL** ως relational database
- **JWT Authentication** για ασφαλή αυθεντικοποίηση
- **Passport** για guards και strategies
- **DTOs & class-validator** για έλεγχο εισόδου δεδομένων

---

## 🔐 Authentication

Η αυθεντικοποίηση γίνεται με **JWT tokens**.

Μετά το login ή το register, το backend επιστρέφει ένα JWT token, το οποίο πρέπει να αποστέλλεται σε κάθε επόμενο request μέσω του header:


### Βασικά endpoints:
- `POST /auth/register` – Εγγραφή νέου χρήστη
- `POST /auth/login` – Σύνδεση χρήστη
- `GET /users/me` – Επιστροφή στοιχείων του συνδεδεμένου χρήστη

Όλα τα προστατευμένα endpoints ελέγχονται μέσω `JwtAuthGuard` και `JwtStrategy`. Αν το token είναι άκυρο ή ληγμένο, το API επιστρέφει `401 Unauthorized`.

---

## 👥 Teams & Roles

Κάθε χρήστης μπορεί να δημιουργήσει μία ομάδα (team). Ο δημιουργός της ομάδας γίνεται αυτόματα **MANAGER**.

Κατά τη δημιουργία της ομάδας, ο owner καταγράφεται και ως μέλος με ρόλο **MANAGER**.  
Οι ρόλοι που υποστηρίζονται είναι:

- 
- **MANAGER**: Μπορεί να διαχειρίζεται μέλη και να δημιουργεί projects
- **MEMBER**: Μπορεί να βλέπει projects και tasks

Οι προσκλήσεις μελών γίνονται με email και το backend επιλύει το email σε userId.

---

## 📁 Projects

Κάθε project ανήκει σε μία ομάδα.

Δικαίωμα δημιουργίας project έχουν:

- οι χρήστες με ρόλο **MANAGER**

Κατά τη δημιουργία ενός project, αποθηκεύεται ποιος χρήστης το δημιούργησε (`createdBy`), ο οποίος θεωρείται ο **project manager**.

Όλα τα μέλη της ομάδας μπορούν να δουν τα projects.

---

## ✅ Tasks

Τα tasks ανήκουν σε projects και ακολουθούν λογική Kanban με καταστάσεις όπως:
- To Do
- In Progress
- Done

Δικαίωμα δημιουργίας tasks έχουν:
- ο **project manager** (δημιουργός του project)
-

Όλα τα μέλη της ομάδας μπορούν:
- να βλέπουν τα tasks
- να αλλάζουν την κατάσταση ενός task

---

## 🛠️ Build & Run

### Προαπαιτούμενα
- Node.js (v18+)
- npm
- PostgreSQL

### Ρύθμιση περιβάλλοντος

Δημιουργήστε αρχείο `.env` με τα απαραίτητα στοιχεία, όπως:
- στοιχεία σύνδεσης PostgreSQL
- JWT secret

### Εγκατάσταση dependencies
```bash
npm install

Για να εκτελεστεί σε Development,χρησιμοποιώ την εντολή
npm run start:dev
