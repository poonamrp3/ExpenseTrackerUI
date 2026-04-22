const API_BASE = "http://localhost:5250/api"; // Hardcode for the final test

export const api = {
  getExpenses: async (catId = null) => {
    const url = catId ? `${API_BASE}/expenses?categoryId=${catId}` : `${API_BASE}/expenses`;
    const res = await fetch(url);
    return res.json();
  },
  createExpense: async (expense) => {
    const res = await fetch(`${API_BASE}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: Number(expense.amount),
        description: expense.description,
        categoryId: Number(expense.categoryId),
        date: new Date().toISOString(),
        clientRequestId: crypto.randomUUID() // Must be a valid GUID string
      })
    });
    if (!res.ok) throw new Error("Backend Error");
    return res.json();
  }
};