import React from 'react';
import styled from 'styled-components';

const Card = styled.section`
  background: var(--nb-surface);
  border: 1px solid var(--nb-border);
  border-radius: var(--nb-radius);
  padding: 24px;
`;

const VirtualCard = styled.div`
  max-width: 380px;
  padding: 24px;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--nb-accent) 0%, var(--nb-accent-hover) 100%);
  color: var(--nb-accent-text);
  margin-top: 16px;
`;

export default function Cards() {
  return (
    <Card>
      <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Cards (Coming Soon)</h2>
      <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--nb-muted)' }}>
        Card controls and virtual card issuance are preview-only until card backend APIs are added.
      </p>

      <VirtualCard>
        <div style={{ fontSize: '0.78rem', opacity: 0.85, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          NexaBank Debit (Demo)
        </div>
        <div style={{ fontSize: '1.35rem', fontWeight: 700, letterSpacing: '0.14em', margin: '28px 0 24px' }}>
          •••• •••• •••• 4582
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem' }}>
          <span>SHREYA PANEKAR</span>
          <span>VALID THRU 12/29</span>
        </div>
      </VirtualCard>
    </Card>
  );
}
