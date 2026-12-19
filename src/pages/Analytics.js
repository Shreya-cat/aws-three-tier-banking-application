import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { getTransactions } from '../services/transactionApi';

const Card = styled.section`
  background: var(--nb-surface);
  border: 1px solid var(--nb-border);
  border-radius: var(--nb-radius);
  padding: 22px;
  margin-bottom: 20px;
`;

const BarRow = styled.div`
  margin: 14px 0;
`;

const Track = styled.div`
  height: 12px;
  border-radius: 999px;
  background: var(--nb-surface-alt);
  overflow: hidden;
  margin-top: 6px;
`;

const Fill = styled.div`
  height: 100%;
  width: ${({ $pct }) => Math.max(0, Math.min(100, $pct))}%;
  background: ${({ $color }) => $color};
  border-radius: 999px;
`;

export default function Analytics() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    getTransactions().then(setTransactions).catch(() => setTransactions([]));
  }, []);

  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach((tx) => {
      const n = parseFloat(tx.amount) || 0;
      if (n >= 0) income += n;
      else expense += Math.abs(n);
    });
    const maxVal = Math.max(income, expense, 1);
    return { income, expense, maxVal, count: transactions.length };
  }, [transactions]);

  return (
    <Card>
      <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Spending Analytics (Live DB)</h2>
      <p style={{ margin: '6px 0 18px', fontSize: '0.84rem', color: 'var(--nb-muted)' }}>
        Computed from {stats.count} transaction records in RDS MySQL. Monthly trends will unlock once a <code>created_at</code> column is added.
      </p>

      <BarRow>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
          <span>Total Money Received</span>
          <strong>₹{stats.income.toLocaleString('en-IN')}</strong>
        </div>
        <Track>
          <Fill $pct={(stats.income / stats.maxVal) * 100} $color="#059669" />
        </Track>
      </BarRow>

      <BarRow>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
          <span>Total Money Spent</span>
          <strong>₹{stats.expense.toLocaleString('en-IN')}</strong>
        </div>
        <Track>
          <Fill $pct={(stats.expense / stats.maxVal) * 100} $color="#DC2626" />
        </Track>
      </BarRow>
    </Card>
  );
}
