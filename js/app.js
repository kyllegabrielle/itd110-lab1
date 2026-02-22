// =============================================
//  StudentDB — app.js
//  Handles all CRUD operations via Fetch API
// =============================================

const API = 'http://localhost:5001/api/students';

// --- DOM References ---
const form        = document.getElementById('student-form');
const studentId   = document.getElementById('student-id');
const nameInput   = document.getElementById('name');
const emailInput  = document.getElementById('email');
const courseInput = document.getElementById('course');
const allowInput  = document.getElementById('allowance');
const formTitle   = document.getElementById('form-title');
const submitBtn   = document.getElementById('submit-btn');
const submitSpan  = submitBtn.querySelector('span');
const cancelBtn   = document.getElementById('cancel-btn');
const tbody       = document.getElementById('students-body');
const emptyRow    = document.getElementById('empty-row');
const countBadge  = document.getElementById('count-badge');
const toast       = document.getElementById('toast');
const refreshBtn  = document.getElementById('refresh-btn');

// Modal
const modalOverlay   = document.getElementById('modal-overlay');
const confirmDelete  = document.getElementById('confirm-delete');
const cancelDelete   = document.getElementById('cancel-delete');
let pendingDeleteId  = null;

// =============================================
//  FETCH ALL STUDENTS
// =============================================
async function loadStudents() {
  try {
    const res  = await fetch(API);
    const data = await res.json();
    renderTable(data);
  } catch (err) {
    showToast('⚠ Cannot connect to backend. Is the server running?', 'error');
  }
}

// =============================================
//  RENDER TABLE
// =============================================
function renderTable(students) {
  // Remove all rows except empty-row
  [...tbody.querySelectorAll('tr:not(#empty-row)')].forEach(r => r.remove());

  countBadge.textContent = students.length;

  if (students.length === 0) {
    emptyRow.classList.remove('hidden');
    return;
  }

  emptyRow.classList.add('hidden');

  students.forEach((s, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${escHtml(s.name)}</td>
      <td>${escHtml(s.email)}</td>
      <td>${escHtml(s.course)}</td>
      <td>₱${Number(s.allowance || 0).toLocaleString()}</td>
      <td class="actions-cell">
        <button class="btn-edit"   data-id="${s._id}">Edit</button>
        <button class="btn-delete" data-id="${s._id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Attach row button events
  tbody.querySelectorAll('.btn-edit').forEach(btn =>
    btn.addEventListener('click', () => loadEditForm(btn.dataset.id))
  );
  tbody.querySelectorAll('.btn-delete').forEach(btn =>
    btn.addEventListener('click', () => openDeleteModal(btn.dataset.id))
  );
}

// =============================================
//  CREATE STUDENT
// =============================================
async function createStudent(data) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

// =============================================
//  UPDATE STUDENT
// =============================================
async function updateStudent(id, data) {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

// =============================================
//  DELETE STUDENT
// =============================================
async function deleteStudent(id) {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw await res.json();
  return res.json();
}

// =============================================
//  LOAD STUDENT INTO EDIT FORM
// =============================================
async function loadEditForm(id) {
  try {
    const res     = await fetch(`${API}/${id}`);
    const student = await res.json();

    studentId.value   = student._id;
    nameInput.value   = student.name;
    emailInput.value  = student.email;
    courseInput.value = student.course;
    allowInput.value  = student.allowance || 0;

    formTitle.textContent      = 'Edit Student';
    submitSpan.textContent     = 'Update Student';
    cancelBtn.classList.remove('hidden');

    // Smooth scroll to form on mobile
    document.querySelector('.form-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (err) {
    showToast('Failed to load student data.', 'error');
  }
}

// =============================================
//  RESET FORM
// =============================================
function resetForm() {
  form.reset();
  studentId.value            = '';
  formTitle.textContent      = 'New Student';
  submitSpan.textContent     = 'Add Student';
  cancelBtn.classList.add('hidden');
}

// =============================================
//  FORM SUBMIT
// =============================================
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    name:      nameInput.value.trim(),
    email:     emailInput.value.trim(),
    course:    courseInput.value.trim(),
    allowance: Number(allowInput.value) || 0
  };

  const id = studentId.value;

  try {
    if (id) {
      await updateStudent(id, payload);
      showToast('✓ Student updated successfully!', 'success');
    } else {
      await createStudent(payload);
      showToast('✓ Student added successfully!', 'success');
    }
    resetForm();
    loadStudents();
  } catch (err) {
    const msg = err?.message || 'Something went wrong. Try again.';
    showToast(`✗ ${msg}`, 'error');
  }
});

cancelBtn.addEventListener('click', resetForm);
refreshBtn.addEventListener('click', loadStudents);

// =============================================
//  DELETE MODAL
// =============================================
function openDeleteModal(id) {
  pendingDeleteId = id;
  modalOverlay.classList.remove('hidden');
}

cancelDelete.addEventListener('click', () => {
  modalOverlay.classList.add('hidden');
  pendingDeleteId = null;
});

confirmDelete.addEventListener('click', async () => {
  if (!pendingDeleteId) return;
  try {
    await deleteStudent(pendingDeleteId);
    showToast('✓ Student deleted.', 'success');
    loadStudents();
  } catch (err) {
    showToast('✗ Failed to delete student.', 'error');
  } finally {
    modalOverlay.classList.add('hidden');
    pendingDeleteId = null;
  }
});

// Close modal on overlay click
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.add('hidden');
    pendingDeleteId = null;
  }
});

// =============================================
//  TOAST NOTIFICATION
// =============================================
let toastTimer;
function showToast(message, type = 'success') {
  clearTimeout(toastTimer);
  toast.textContent  = message;
  toast.className    = `toast ${type}`;
  toast.classList.remove('hidden');
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3500);
}

// =============================================
//  HELPERS
// =============================================
function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

// =============================================
//  INIT
// =============================================
loadStudents();