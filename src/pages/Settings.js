import React from 'react';
import styled from 'styled-components';
import { THEME_PRESETS } from '../theme';
import { useNexaTheme } from '../context/ThemeContext';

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

  @media (max-width: 900px) {
    grid-column: span 12;
  }
`;

const PresetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
  margin-top: 14px;
`;

const PresetCard = styled.button`
  text-align: left;
  border: 2px solid ${({ $active }) => ($active ? 'var(--nb-accent)' : 'var(--nb-border)')};
  background: var(--nb-bg);
  color: var(--nb-text);
  border-radius: 12px;
  padding: 14px;
  cursor: pointer;
  transition: border-color 150ms ease;
`;

const Swatches = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 10px;
`;

const Dot = styled.span`
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
  border: 1px solid rgba(15, 23, 42, 0.15);
`;

const ModeRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 12px;
`;

const ModeBtn = styled.button`
  border: 1px solid ${({ $active }) => ($active ? 'var(--nb-accent)' : 'var(--nb-border)')};
  background: ${({ $active }) => ($active ? 'var(--nb-accent)' : 'var(--nb-surface-alt)')};
  color: ${({ $active }) => ($active ? 'var(--nb-accent-text)' : 'var(--nb-text)')};
  border-radius: 10px;
  padding: 9px 16px;
  font-weight: 600;
  font-size: 0.86rem;
  cursor: pointer;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--nb-border);
  font-size: 0.9rem;

  &:last-child {
    border-bottom: none;
  }
`;

export default function Settings() {
  const { prefs, setPresetId, setMode, setCustomAccent, resetTheme } = useNexaTheme();

  return (
    <Grid>
      <Card $span={12}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Appearance &amp; Theme Customization</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--nb-muted)' }}>
              Changes apply instantly across the entire dashboard and stay saved in this browser.
            </p>
          </div>
          <ModeBtn type="button" onClick={resetTheme}>
            Reset Default
          </ModeBtn>
        </div>

        <PresetGrid>
          {Object.values(THEME_PRESETS).map((preset) => {
            const active = prefs.presetId === preset.id;
            return (
              <PresetCard
                key={preset.id}
                type="button"
                $active={active}
                onClick={() => setPresetId(preset.id)}
              >
                <Swatches>
                  {preset.swatches.map((hex) => (
                    <Dot key={hex} $color={hex} />
                  ))}
                </Swatches>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{preset.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--nb-muted)', marginTop: 4 }}>
                  {preset.description}
                </div>
              </PresetCard>
            );
          })}
        </PresetGrid>

        <div style={{ marginTop: 22 }}>
          <strong style={{ fontSize: '0.9rem' }}>Display Mode</strong>
          <ModeRow>
            {[
              { id: 'light', label: 'Light Mode' },
              { id: 'dark', label: 'Dark Mode' },
              { id: 'system', label: 'System Default' },
            ].map((opt) => (
              <ModeBtn
                key={opt.id}
                type="button"
                $active={prefs.mode === opt.id}
                onClick={() => setMode(opt.id)}
              >
                {opt.label}
              </ModeBtn>
            ))}
          </ModeRow>
        </div>

        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 }}>
            Custom Accent Color
            <input
              type="color"
              value={prefs.customAccent || '#2563EB'}
              onChange={(e) => setCustomAccent(e.target.value)}
              style={{ width: 42, height: 34, border: 'none', background: 'transparent', cursor: 'pointer' }}
            />
          </label>
          {prefs.customAccent && (
            <ModeBtn type="button" onClick={() => setCustomAccent('')}>
              Clear Custom Accent
            </ModeBtn>
          )}
        </div>
      </Card>

      <Card $span={6}>
        <h3 style={{ margin: '0 0 8px' }}>Profile Settings</h3>
        <InfoRow>
          <span style={{ color: 'var(--nb-muted)' }}>Display Name</span>
          <strong>Shreya Panekar</strong>
        </InfoRow>
        <InfoRow>
          <span style={{ color: 'var(--nb-muted)' }}>Account Tier</span>
          <strong>Personal Savings (Demo)</strong>
        </InfoRow>
        <InfoRow>
          <span style={{ color: 'var(--nb-muted)' }}>Currency</span>
          <strong>INR (₹)</strong>
        </InfoRow>
      </Card>

      <Card $span={6}>
        <h3 style={{ margin: '0 0 8px' }}>Security &amp; Notifications</h3>
        <InfoRow>
          <span style={{ color: 'var(--nb-muted)' }}>Authentication Backend</span>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--nb-muted)' }}>Coming Soon</span>
        </InfoRow>
        <InfoRow>
          <span style={{ color: 'var(--nb-muted)' }}>Two-Factor Authentication</span>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--nb-muted)' }}>Coming Soon</span>
        </InfoRow>
        <InfoRow>
          <span style={{ color: 'var(--nb-muted)' }}>Email &amp; SMS Alerts</span>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--nb-muted)' }}>Coming Soon</span>
        </InfoRow>
      </Card>
    </Grid>
  );
}
