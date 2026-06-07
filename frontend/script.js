
const apiURL = "http://localhost:4000/api";

// ================== Signup ==================
if (document.getElementById('signupForm')) {
  document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      await axios.post(`${apiURL}/user/signup`, { name, email, password });
      alert("Signup successful! Please login.");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed!");
    }
  });
}

// ================== Login ==================
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      const res = await axios.post(`${apiURL}/user/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      alert("Login successful!");
      window.location.href = "dashboard.html";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed!");
    }
  });
}

// ================== Dashboard ==================
if (document.getElementById('expenseForm')) {
  const token = localStorage.getItem('token');
  const expenseAPI = `${apiURL}/expense`;

  // Add Expense
  document.getElementById('expenseForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const amount = document.getElementById('expenseamount').value;
    const description = document.getElementById('description').value;
    const category = document.getElementById('category').value;

    try {
      await axios.post(`${expenseAPI}/add-expense`, { amount, description, category }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Expense added!");
      loadExpenses();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to add expense!");
    }
  });

  // Load Expenses
  async function loadExpenses() {
    try {
      const res = await axios.get(`${expenseAPI}/get-expenses`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const list = document.getElementById('expense-list');
      list.innerHTML = '';
      res.data.expenses.forEach(exp => {
        const li = document.createElement('li');
        li.textContent = `${exp.amount} - ${exp.category} - ${exp.description}`;
        const btn = document.createElement('button');
        btn.textContent = "Delete";
        btn.className = "delete-btn";
        btn.onclick = async () => {
          await axios.delete(`${expenseAPI}/delete-expense/${exp.id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          loadExpenses();
        };
        li.appendChild(btn);
        list.appendChild(li);
      });
    } catch (err) {
      console.error("Error loading expenses:", err.response?.data || err);
    }
  }

  loadExpenses();
}
