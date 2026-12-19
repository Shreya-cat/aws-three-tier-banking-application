import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { getTransactions, addTransaction } from '../../services/transactionApi';

const DEMO_OPENING_BALANCE = 100000;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
`;

const Card = styled.section`
  grid-column: span ${({ $span = 12 }) => $span};
  background: var(--nb-surface);
  border: 1px solid var(--nb-border);
  border-radius: var(--nb-radius);
  padding: 22px;
  min-width: 0;

  @media (max-width: 960px) {
    grid-column: span 12;
  }
`;

const HeroCard = styled(Card)`
  background: linear-gradient(135deg, var(--nb-accent) 0%, var(--nb-accent-hover) 100%);
  color: var(--nb-accent-text);
  border: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const Label = styled.span`
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.85;
`;

const BalanceValue = styled.div`
  font-size: clamp(1.9rem, 3.2vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-top: 4px;
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${({ $light }) => ($light ? 'rgba(255,255,255,0.18)' : 'var(--nb-surface-alt)')};
  color: ${({ $light }) => ($light ? 'inherit' : 'var(--nb-text)')};
`;

const GhostBtn = styled.button`
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.14);
  color: inherit;
  border-radius: 10px;
  padding: 7px 12px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
`;

const PrimaryBtn = styled.button`
  border: none;
  background: var(--nb-accent);
  color: var(--nb-accent-text);
  border-radius: 10px;
  padding: 10px 16px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ActionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const ActionTile = styled.button`
  border: 1px solid var(--nb-border);
  background: var(--nb-surface-alt);
  color: var(--nb-text);
  border-radius: 12px;
  padding: 14px 12px;
  text-align: left;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.65 : 1)};
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color 150ms ease;

  &:hover:not(:disabled) {
    border-color: var(--nb-accent);
  }
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 18px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const StatBox = styled.div`
  background: var(--nb-surface-alt);
  border-radius: 12px;
  padding: 14px;
  span {
    display: block;
    font-size: 0.78rem;
    color: var(--nb-muted);
    margin-bottom: 4px;
  }
  strong {
    font-size: 1.15rem;
    letter-spacing: -0.02em;
  }
`;

const BarTrack = styled.div`
  height: 10px;
  border-radius: 999px;
  background: var(--nb-surface-alt);
  overflow: hidden;
  margin-top: 6px;
`;

const BarFill = styled.div`
  height: 100%;
  border-radius: 999px;
  width: ${({ $pct }) => Math.max(0, Math.min(100, $pct))}%;
  background: ${({ $color }) => $color};
  transition: width 260ms ease;
`;

const TxList = styled.div`
  display: flex;
  flex-direction: column;
  divide-y: 1px solid var(--nb-border);
`;

const TxRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--nb-border);

  &:last-child {
    border-bottom: none;
  }
`;

const TxIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--nb-surface-alt);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
  color: ${({ $positive }) => ($positive ? '#059669' : '#DC2626')};
`;

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(2, 6, 23, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ModalCard = styled.div`
  width: 100%;
  max-width: 420px;
  background: var(--nb-surface);
  color: var(--nb-text);
  border: 1px solid var(--nb-border);
  border-radius: var(--nb-radius);
  padding: 22px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--nb-border);
  background: var(--nb-bg);
  color: var(--nb-text);
  margin-top: 6px;
  font-size: 0.94rem;
`;

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);
}

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hideBalance, setHideBalance] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formMsg, setFormMsg] = useState('');

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const rows = await getTransactions();
      setTransactions(rows);
    } catch (err) {
      setError('Could not load transactions from /api/transaction. Please check the backend service.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach((tx) => {
      const num = parseFloat(tx.amount);
      if (Number.isNaN(num)) return;
      if (num >= 0) income += num;
      else expense += Math.abs(num);
    });
    const net = income - expense;
    const totalFlow = income + expense;
    return {
      income,
      expense,
      net,
      currentBalance: DEMO_OPENING_BALANCE + net,
      incomePct: totalFlow > 0 ? (income / totalFlow) * 100 : 50,
      expensePct: totalFlow > 0 ? (expense / totalFlow) * 100 : 50,
    };
  }, [transactions]);

  const recent = useMemo(() => [...transactions].reverse().slice(0, 6), [transactions]);

  async function handleAddSubmit(e) {
    e.preventDefault();
    setFormMsg('');
    const num = parseFloat(amount);
    if (!desc.trim() || Number.isNaN(num)) {
      setFormMsg('Enter a valid description and numeric amount.');
      return;
    }
    setSubmitting(true);
    try {
      await addTransaction({ amount: String(num), desc: desc.trim() });
      setDesc('');
      setAmount('');
      setModalOpen(false);
      await loadData();
    } catch {
      setFormMsg('Failed to save transaction to backend.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Grid>
      <HeroCard $span={7}>
        <Row>
          <div>
            <Label>Total Available Balance (Transaction-Based)</Label>
            <BalanceValue>
              {hideBalance ? '₹ ••••••••' : formatINR(summary.currentBalance)}
            </BalanceValue>
          </div>
          <GhostBtn type="button" onClick={() => setHideBalance((v) => !v)}>
            {hideBalance ? 'Show Balance' : 'Hide Balance'}
          </GhostBtn>
        </Row>

        <Row>
          <div>
            <div style={{ fontWeight: 600 }}>Savings Account</div>
            <div style={{ fontSize: '0.88rem', opacity: 0.85, letterSpacing: '0.08em' }}>
              •••• •••• 4582
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Pill $light>Active</Pill>
            <Pill $light>Demo Opening ₹1,00,000 + Live DB</Pill>
          </div>
        </Row>
      </HeroCard>

      <Card $span={5}>
        <Row style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Account Overview</h2>
          <Pill>INR</Pill>
        </Row>
        <TxRow>
          <span style={{ color: 'var(--nb-muted)', fontSize: '0.88rem' }}>Account Holder</span>
          <strong>Shreya Panekar</strong>
        </TxRow>
        <TxRow>
          <span style={{ color: 'var(--nb-muted)', fontSize: '0.88rem' }}>Account Type</span>
          <strong>Personal Savings</strong>
        </TxRow>
        <TxRow>
          <span style={{ color: 'var(--nb-muted)', fontSize: '0.88rem' }}>Account Number</span>
          <strong>•••• •••• 4582</strong>
        </TxRow>
        <TxRow>
          <span style={{ color: 'var(--nb-muted)', fontSize: '0.88rem' }}>Database Records</span>
          <strong>{loading ? '...' : transactions.length}</strong>
        </TxRow>
        <div style={{ marginTop: 12 }}>
          <Link to="/settings" style={{ fontSize: '0.86rem', fontWeight: 600 }}>
            Customize theme &amp; appearance →
          </Link>
        </div>
      </Card>

      <Card $span={12}>
        <Row style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Quick Actions</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--nb-muted)' }}>
            Add Money connects directly to RDS MySQL
          </span>
        </Row>
        <ActionGrid>
          <ActionTile type="button" onClick={() => setModalOpen(true)}>
            <strong style={{ fontSize: '1.1rem' }}>+</strong>
            <strong>Add Transaction</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--nb-muted)' }}>Live API</span>
          </ActionTile>
          <ActionTile as={Link} to="/transactions">
            <strong style={{ fontSize: '1.1rem' }}>⇄</strong>
            <strong>View Transactions</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--nb-muted)' }}>Full history</span>
          </ActionTile>
          <ActionTile type="button" disabled title="Coming soon — backend transfer API not configured">
            <strong style={{ fontSize: '1.1rem' }}>↗</strong>
            <strong>Send Money</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--nb-muted)' }}>Coming soon</span>
          </ActionTile>
          <ActionTile type="button" disabled title="Coming soon — biller API not configured">
            <strong style={{ fontSize: '1.1rem' }}>▤</strong>
            <strong>Pay Bills</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--nb-muted)' }}>Coming soon</span>
          </ActionTile>
        </ActionGrid>
      </Card>

      <Card $span={6}>
        <Row style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Income &amp; Expense Overview</h2>
          <Pill>From DB amounts</Pill>
        </Row>
        <StatGrid>
          <StatBox>
            <span>Money Received</span>
            <strong style={{ color: '#059669' }}>{formatINR(summary.income)}</strong>
          </StatBox>
          <StatBox>
            <span>Money Spent</span>
            <strong style={{ color: '#DC2626' }}>{formatINR(summary.expense)}</strong>
          </StatBox>
          <StatBox>
            <span>Net Flow</span>
            <strong>{formatINR(summary.net)}</strong>
          </StatBox>
        </StatGrid>

        <div style={{ marginBottom: 12 }}>
          <Row style={{ fontSize: '0.82rem' }}>
            <span>Inflow (positive amounts)</span>
            <span>{Math.round(summary.incomePct)}%</span>
          </Row>
          <BarTrack>
            <BarFill $pct={summary.incomePct} $color="#059669" />
          </BarTrack>
        </div>
        <div>
          <Row style={{ fontSize: '0.82rem' }}>
            <span>Outflow (negative amounts)</span>
            <span>{Math.round(summary.expensePct)}%</span>
          </Row>
          <BarTrack>
            <BarFill $pct={summary.expensePct} $color="#DC2626" />
          </BarTrack>
        </div>
        <p style={{ margin: '14px 0 0', fontSize: '0.78rem', color: 'var(--nb-muted)' }}>
          Note: The current MySQL schema only stores <code>id</code>, <code>amount</code>, and{' '}
          <code>description</code>. Prefix expenses with a minus sign (e.g. <code>-250</code>) until
          a <code>type</code> column is added.
        </p>
      </Card>

      <Card $span={6}>
        <Row style={{ marginBottom: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Recent Transactions</h2>
          <Link to="/transactions" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
            View all →
          </Link>
        </Row>

        {loading && <p style={{ color: 'var(--nb-muted)', fontSize: '0.9rem' }}>Loading transactions…</p>}
        {!loading && error && (
          <p style={{ color: '#DC2626', fontSize: '0.9rem' }}>{error}</p>
        )}
        {!loading && !error && recent.length === 0 && (
          <p style={{ color: 'var(--nb-muted)', fontSize: '0.9rem' }}>
            No transactions yet. Click <strong>Add Transaction</strong> above to add your first record.
          </p>
        )}
        {!loading && !error && recent.length > 0 && (
          <TxList>
            {recent.map((tx) => {
              const num = parseFloat(tx.amount) || 0;
              const isPositive = num >= 0;
              return (
                <TxRow key={tx.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <TxIcon $positive={isPositive}>{isPositive ? '↓' : '↑'}</TxIcon>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '0.92rem',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {tx.description}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--nb-muted)' }}>
                        Ref #{tx.id} · {isPositive ? 'Credit' : 'Debit'}
                      </div>
                    </div>
                  </div>
                  <strong style={{ color: isPositive ? '#059669' : '#DC2626', whiteSpace: 'nowrap' }}>
                    {isPositive ? '+' : ''}
                    {formatINR(num)}
                  </strong>
                </TxRow>
              );
            })}
          </TxList>
        )}
      </Card>

      {modalOpen && (
        <ModalBackdrop onClick={() => setModalOpen(false)}>
          <ModalCard onClick={(e) => e.stopPropagation()}>
            <Row style={{ marginBottom: 14 }}>
              <h3 style={{ margin: 0 }}>Add Transaction</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ border: 'none', background: 'transparent', color: 'var(--nb-muted)', cursor: 'pointer', fontSize: '1.1rem' }}
              >
                ✕
              </button>
            </Row>
            <form onSubmit={handleAddSubmit}>
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Description
                  <Input
                    type="text"
                    placeholder="e.g. Salary Credit or Coffee Shop"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    required
                  />
                </label>
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Amount (use - for expense)
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="e.g. 1500 or -250"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </label>
              </div>
              {formMsg && (
                <p style={{ color: '#DC2626', fontSize: '0.84rem', margin: '0 0 12px' }}>{formMsg}</p>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{
                    border: '1px solid var(--nb-border)',
                    background: 'transparent',
                    color: 'var(--nb-text)',
                    borderRadius: 10,
                    padding: '9px 14px',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <PrimaryBtn type="submit" disabled={submitting}>
                  {submitting ? 'Saving…' : 'Save Transaction'}
                </PrimaryBtn>
              </div>
            </form>
          </ModalCard>
        </ModalBackdrop>
      )}
    </Grid>
  );
}
