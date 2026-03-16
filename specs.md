

# **Student Information System (SIS) – Specification Document**

## **1. Overview**

The Student Information System (SIS) is a web-based application designed to manage and track student records efficiently. It allows administrators to **create, read, update, and delete (CRUD)** student data. The system also provides search functionality and detailed views of individual students, including personal and academic information.

---

## **2. Features**

### **2.1 Dashboard**

* Displays a **table of students** with the following columns:

  * **Student Name** (First Name + Last Name)
  * **Course**
  * **Year Level**
  * **Email** (gmail.com or other domains)
* **Search Bar**:

  * Search by name, course, year level, or email.
* **Action Buttons**:

  * **Add Student** → Opens a form to create a new student.
  * **View/Edit** → Opens detailed student information (see 2.2).
  * **Delete** → Deletes the student after confirmation.

---

### **2.2 Student Detail View**

* Opens when clicking on a student in the table.
* Shows **full personal and academic details**:

  * **Personal Details:**

    * First Name
    * Last Name
    * Date of Birth
    * Gender
    * Address
    * Phone Number
    * Email
    * Parent/Guardian Names
  * **Academic Details:**

    * Course
    * Year Level
    * Section

* **Action Buttons**:

  * **Edit** → Updates student information.
  * **Delete** → Deletes the student record.
  * **Back** → Returns to the dashboard.

---

### **2.3 CRUD Operations**

1. **Create Student**

   * Form fields for all personal and academic details.
   * Validation for required fields (e.g., email format must include `@gmail.com`).
   * Submit saves the new student to the database.

2. **Read Student**

   * Dashboard displays all students.
   * Clicking a student shows full details (2.2).

3. **Update Student**

   * Editable form in the detailed view.
   * Save updates the student record in the database.

4. **Delete Student**

   * Confirmation prompt before deletion.
   * Removes the student from the database.

---

### **2.4 Search & Filter**

* Search bar allows live search by:

  * Name
  * Course
  * Year Level
  * Email
* Filter dropdowns (optional):

  * Course
  * Year Level

---


## **4. User Interface (UI) Requirements**

* Responsive design for desktop and tablet.
* Clean and simple dashboard layout.
* Modals or separate pages for Add/Edit Student.
* Highlight the selected student row in the table.
* Confirmation dialog for Delete action.

---

## **5. Technologies**

* **Frontend**: HTML, CSS, TypeScript (React / Angular / Vue optional)
* **Backend**: NestJS
* **Database**: DONT USE DATABASE
* **Validation & Security**:

  * Input validation for all forms.
  * Email uniqueness check.

---

