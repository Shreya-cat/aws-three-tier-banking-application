import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import {
  getTransactions,
  addTransaction,
  deleteAllTransactions,
  deleteTransactionById,
} from '../services/transactionApi';

const Card = styled.section`
  background: var(--nb-surface);
  border: 1px solid var(--nb-border);
  border-radius: var(--nb-radius);
  padding: 22px;
  margin-bottom: 20px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const Controls = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 12px;
  margin-top: 14px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--nb-border);
  background: var(--nb-bg);
  color: var(--nb-text);
  font-size: 0.92rem;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--nb-border);
  background: var(--nb-bg);
  color: var(--nb-text);
  font-size: 0.92rem;
`;

const Btn = styled.button`
  border: ${({ $variant }) => ($variant === 'outline' ? '1px solid var(--nb-border)' : 'none')};
  background: ${({ $variant }) =>
    $variant === 'danger'
      ? '#DC2626'
      : $variant === 'outline'
      ? 'transparent'
      : 'var(--nb-accent)'};
  color: ${({ $variant }) => ($variant === 'outline' ? 'var(--nb-text)' : '#FFFFFF')};
  border-radius: 10px;
  padding: 9px 14px;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const AddForm = styled.form`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 12px;
  margin-top: 14px;
  align-items: end;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const TxRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--nb-border);

  &:last-child {
    border-bottom: none;
  }
`;

const Badge = styled.span`
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  background: ${({ $positive }) =>
    $positive ? 'rgba(5, 150, 105, 0.14)' : 'rgba(220, 38, 38, 0.14)'};
  color: ${({ $positive }) => ($positive ? '#059669' : '#DC2626')};
`;

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);
}

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [txType, setTxType] = useState('income');
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const rows = await getTransactions();
      setTransactions(rows);
    } catch {
      setError('Could not load transactions from /api/transaction.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = transactions.filter((tx) => {
      const num = parseFloat(tx.amount) || 0;
      const matchesQuery =
        !q ||
        String(tx.description || '').toLowerCase().includes(q) ||
        String(tx.id).includes(q);
      const matchesType =
        filterType === 'all' ||
        (filterType === 'income' && num >= 0) ||
        (filterType === 'expense' && num < 0);
      return matchesQuery && matchesType;
    });

    if (sortBy === 'latest') return [...list].sort((a, b) => Number(b.id) - Number(a.id));
    if (sortBy === 'amount-desc')
      return [...list].sort((a, b) => Math.abs(parseFloat(b.amount) || 0) - Math.abs(parseFloat(a.amount) || 0));
    if (sortBy === 'amount-asc')
      return [...list].sort((a, b) => Math.abs(parseFloat(a.amount) || 0) - Math.abs(parseFloat(b.amount) || 0));
    return list;
  }, [transactions, search, filterType, sortBy]);

  async function handleAdd(e) {
    e.preventDefault();
    setStatusMsg('');
    setError('');
    const raw = Math.abs(parseFloat(amount));
    if (!desc.trim() || Number.isNaN(raw)) {
      setError('Enter a valid description and positive numeric amount.');
      return;
    }
    const signedAmount = txType === 'expense' ? -raw : raw;
    setSubmitting(true);
    try {
      await addTransaction({ amount: String(signedAmount), desc: desc.trim() });
      setDesc('');
      setAmount('');
      setStatusMsg('Transaction added to RDS MySQL.');
      await loadData();
    } catch {
      setError('Failed to add transaction.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteOne(id) {
    if (!window.confirm(`Delete transaction #${id}?`)) return;
    setError('');
    setStatusMsg('');
    try {
      await deleteTransactionById(id);
      setStatusMsg(`Deleted transaction #${id}.`);
      await loadData();
    } catch {
      setError(`Could not delete transaction #${id}.`);
    }
  }

  async function handleDeleteAll() {
    if (
      !window.confirm(
        'This will run TRUNCATE TABLE transactions and permanently delete ALL records. Continue?'
      )
    ) {
      return;
    }
    setError('');
    setStatusMsg('');
    try {
      await deleteAllTransactions();
      setStatusMsg('All transactions cleared and ID counter reset.');
      await loadData();
    } catch {
      setError('Failed to delete all transactions.');
    }
  }

  return (
    <div>
      <Card>
        <Row>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Add Transaction</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--nb-muted)' }}>
              Expenses are stored as negative amounts so only supported backend fields (amount, desc) are sent.
            </p>
          </div>
        </Row>
        <AddForm onSubmit={handleAdd}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Description</label>
            <Input
              type="text"
              placeholder="e.g. Salary, Groceries, Rent"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Amount (₹)</label>
            <Input
              type="number"
              step="0.01"
              min="0"
              placeholder="500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Type</label>
            <Select value={txType} onChange={(e) => setTxType(e.target.value)}>
              <option value="income">Income (+)</option>
              <option value="expense">Expense (-)</option>
            </Select>
          </div>
          <Btn type="submit" disabled={submitting}>
            {submitting ? 'Adding…' : '+ Add'}
          </Btn>
        </AddForm>
        {statusMsg && (
          <p style={{ color: '#059669', fontSize: '0.85rem', margin: '12px 0 0' }}>{statusMsg}</p>
        )}
        {error && (
          <p style={{ color: '#DC2626', fontSize: '0.85rem', margin: '12px 0 0' }}>{error}</p>
        )}
      </Card>

      <Card>
        <Row>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
              Transaction History ({filtered.length})
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--nb-muted)' }}>
              Live records from AWS RDS MySQL · Date filter available once created_at column is added
            </p>
          </div>
          <Btn
            type="button"
            $variant="danger"
            onClick={handleDeleteAll}
            disabled={transactions.length === 0}
          >
            Delete All Transactions
          </Btn>
        </Row>

        <Controls>
          <Input
            type="text"
            placeholder="Search by description or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income Only</option>
            <option value="expense">Expense Only</option>
          </Select>
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="latest">Sort: Latest ID</option>
            <option value="amount-desc">Sort: Highest Amount</option>
            <option value="amount-asc">Sort: Lowest Amount</option>
          </Select>
        </Controls>

        <div style={{ marginTop: 14 }}>
          {loading && <p style={{ color: 'var(--nb-muted)' }}>Loading transactions…</p>}
          {!loading && filtered.length === 0 && (
            <p style={{ color: 'var(--nb-muted)' }}>No matching transactions found.</p>
          )}
          {!loading &&
            filtered.map((tx) => {
              const num = parseFloat(tx.amount) || 0;
              const isPositive = num >= 0;
              return (
                <TxRow key={tx.id}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600 }}>{tx.description}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--nb-muted)', marginTop: 2 }}>
                      Ref #{tx.id} · <Badge $positive={isPositive}>{isPositive ? 'Income' : 'Expense'}</Badge>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <strong style={{ color: isPositive ? '#059669' : '#DC2626', whiteSpace: 'nowrap' }}>
                      {isPositive ? '+' : ''}
                      {formatINR(num)}
                    </strong>
                    <Btn type="button" $variant="outline" onClick={() => handleDeleteOne(tx.id)}>
                      Delete
                    </Btn>
                  </div>
                </TxRow>
              );
            })}
        </div>
      </Card>
    </div>
  );
}
