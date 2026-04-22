<script setup>
import { ref, onMounted, computed } from 'vue';
import { api } from './api';

const expenses = ref([]);
const amount = ref('');
const description = ref('');
const categoryId = ref(1);

const loadData = async (catId = null) => {
  try {
    // If catId is passed, we filter, otherwise get all
    const data = await api.getExpenses(catId);
    console.log("Data received from API:", data); // Check your browser console!
    expenses.value = data;
  } catch (error) {
    console.error("Failed to load data:", error);
  }
};

const handleSubmit = async () => {
  if (!amount.value || !description.value) return;
  
  try {
    await api.createExpense({
      amount: parseFloat(amount.value),
      description: description.value,
      categoryId: parseInt(categoryId.value),
      date: new Date().toISOString()
    });
    
    // Reset form
    amount.value = '';
    description.value = '';
    // Reload the list to show the new item
    await loadData();
  } catch (error) {
    console.error("Failed to add expense:", error);
  }
};

const handleFilter = (id) => {
  // Use our loadData function with the ID
  loadData(id || null);
};

const total = computed(() => {
  // Ensure we handle cases where 'amount' might be 'Amount' (PascalCase)
  return expenses.value.reduce((sum, item) => {
    const val = item.amount || item.Amount || 0;
    return sum + val;
  }, 0);
});

onMounted(loadData);
</script>

<template>
  <div class="container">
    <h1>Expense Tracker</h1>

    <form @submit.prevent="handleSubmit">
      <input v-model="amount" type="number" placeholder="Amount" required />
      <input v-model="description" type="text" placeholder="Description" required />
      <select v-model="categoryId">
        <option :value="1">Food</option>
        <option :value="2">Transport</option>
      </select>
      <button type="submit">Add Expense</button>
    </form>

    <div class="summary">
      <h2>Total: ₹{{ total.toFixed(2) }}</h2>
    </div>
   <div class="filter-bar">
    <label>Filter by Category: </label>
    <select @change="handleFilter($event.target.value)">
      <option value="">All</option>
      <option value="1">Food</option>
      <option value="2">Transport</option>
    </select>
  </div>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Category</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="exp in expenses" :key="exp.id">
          <td>{{ exp.date ? exp.date.split('T')[0] : 'N/A' }}</td>
          
          <td>{{ exp.description }}</td>
          
          <td>{{ exp.categoryName }}</td>
          
          <td>₹{{ exp.amount }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container { 
  max-width: 800px; 
  margin: 3rem auto; 
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; 
  padding: 2rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  color: #2d3436;
}

h1 { color: #2d3436; font-weight: 700; margin-bottom: 1.5rem; border-bottom: 2px solid #00b894; display: inline-block; }

form { display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 12px; margin-bottom: 2.5rem; background: #f9f9f9; padding: 20px; border-radius: 8px; }

input, select { padding: 10px; border: 1px solid #dfe6e9; border-radius: 6px; outline: none; transition: border 0.2s; }
input:focus { border-color: #00b894; }

button { background: #00b894; color: white; cursor: pointer; border: none; font-weight: 600; padding: 10px 20px; border-radius: 6px; transition: background 0.2s; }
button:hover { background: #55efc4; }

.summary { background: #2d3436; color: white; padding: 15px; border-radius: 8px; margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center; }
.summary h2 { margin: 0; font-size: 1.2rem; }

table { width: 100%; border-collapse: collapse; }
th { text-align: left; padding: 12px; background: #f1f2f6; color: #636e72; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px; }
td { padding: 15px 12px; border-bottom: 1px solid #f1f2f6; }
tr:hover { background: #f9f9f9; }
</style>