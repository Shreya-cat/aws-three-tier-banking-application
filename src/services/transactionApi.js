const API_BASE = '/api/transaction';

async function fetchWithRetry(url, options = {}, retries = 3) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
  } catch (error) {
    if (retries <= 1) throw error;
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return fetchWithRetry(url, options, retries - 1);
  }
}

export async function getTransactions() {
  const data = await fetchWithRetry(API_BASE, { method: 'GET' }, 3);
  return Array.isArray(data?.result) ? data.result : [];
}

export async function addTransaction({ amount, desc }) {
  return fetchWithRetry(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount, desc }),
  }, 1);
}

export async function deleteAllTransactions() {
  return fetchWithRetry(API_BASE, { method: 'DELETE' }, 1);
}

export async function deleteTransactionById(id) {
  return fetchWithRetry(`${API_BASE}/id`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  }, 1);
}
