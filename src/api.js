const API_BASE = "http://localhost:5250/api";
export const api = {
  getExpenses: async () => {
    const res = await fetch(`${API_BASE}/expenses?sort=date_desc`);
    return res.json();
  },
  createExpense: async (expense) => {
    return fetch(`${API_BASE}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...expense, clientRequestId: crypto.randomUUID() })
    }).then(res => res.json());
  }
};