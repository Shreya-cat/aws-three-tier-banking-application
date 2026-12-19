import React, { useState } from 'react';
import styled from 'styled-components';
import { NavLink, Link } from 'react-router-dom';

const ShellWrap = styled.div`
  min-height: 100vh;
  display: flex;
  background: var(--nb-bg);
  color: var(--nb-text);
`;

const Sidebar = styled.aside`
  width: ${({ $collapsed }) => ($collapsed ? '78px' : '248px')};
  flex-shrink: 0;
  background: var(--nb-surface);
  border-right: 1px solid var(--nb-border);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px 14px;
  transition: width 180ms ease, transform 200ms ease;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 40;
    width: 256px;
    transform: ${({ $mobileOpen }) => ($mobileOpen ? 'translateX(0)' : 'translateX(-100%)')};
  }
`;

const Backdrop = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: ${({ $open }) => ($open ? 'block' : 'none')};
    position: fixed;
    inset: 0;
    z-index: 30;
    background: rgba(2, 6, 23, 0.55);
  }
`;

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 8px 20px;
`;

const BrandMark = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
`;

const BrandBadge = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--nb-accent);
  color: var(--nb-accent-text);
  font-weight: 800;
  font-size: 0.95rem;
`;

const IconBtn = styled.button`
  border: 1px solid var(--nb-border);
  background: var(--nb-surface-alt);
  color: var(--nb-text);
  border-radius: 10px;
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: 12px;
  color: var(--nb-muted);
  font-weight: 500;
  font-size: 0.94rem;
  transition: background-color 150ms ease, color 150ms ease;

  &:hover {
    background: var(--nb-surface-alt);
    color: var(--nb-text);
  }

  &.active {
    background: var(--nb-accent);
    color: var(--nb-accent-text);
    font-weight: 600;
  }
`;

const SidebarFooter = styled.div`
  border-top: 1px solid var(--nb-border);
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--nb-muted);
`;

const MainCol = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

const TopBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--nb-surface);
  border-bottom: 1px solid var(--nb-border);
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 768px) {
    padding: 12px 16px;
  }
`;

const GreetingGroup = styled.div`
  min-width: 0;
  h1 {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  p {
    margin: 2px 0 0;
    font-size: 0.84rem;
    color: var(--nb-muted);
  }
`;

const TopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
`;

const ProfilePill = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 6px;
  border-radius: 999px;
  border: 1px solid var(--nb-border);
  background: var(--nb-surface-alt);
  color: var(--nb-text);
  font-size: 0.86rem;
  font-weight: 600;

  @media (max-width: 600px) {
    span.profile-name {
      display: none;
    }
  }
`;

const Avatar = styled.span`
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: var(--nb-accent);
  color: var(--nb-accent-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: 700;
`;

const ContentArea = styled.main`
  flex: 1;
  padding: 24px;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const DesktopOnly = styled.span`
  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileOnly = styled.span`
  display: none;
  @media (max-width: 768px) {
    display: inline-flex;
  }
`;

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: '⌂', exact: true },
  { to: '/transactions', label: 'Transactions', icon: '⇄' },
  { to: '/analytics', label: 'Analytics', icon: '◔' },
  { to: '/cards', label: 'Cards', icon: '▭' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
];

export default function BankShell({ children, subtitle = "Here's your financial overview for today." }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  const greeting = `${getTimeGreeting()}, Shreya Panekar!`;

  return (
    <ShellWrap>
      <Backdrop $open={mobileOpen} onClick={() => setMobileOpen(false)} />
      <Sidebar $collapsed={collapsed} $mobileOpen={mobileOpen} aria-label="Primary navigation">
        <div>
          <BrandRow>
            <BrandMark>
              <BrandBadge>N</BrandBadge>
              {!collapsed && <span>NexaBank</span>}
            </BrandMark>
            <DesktopOnly>
              <IconBtn
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                aria-label="Toggle sidebar width"
              >
                {collapsed ? '»' : '«'}
              </IconBtn>
            </DesktopOnly>
          </BrandRow>

          <NavList>
            {NAV_ITEMS.map((item) => (
              <StyledNavLink
                key={item.to}
                to={item.to}
                exact={item.exact}
                onClick={() => setMobileOpen(false)}
              >
                <span aria-hidden="true">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </StyledNavLink>
            ))}
          </NavList>
        </div>

        <SidebarFooter>
          {!collapsed && (
            <>
              <div>AWS 3-Tier · RDS MySQL</div>
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                Auth Screen (Preview)
              </Link>
            </>
          )}
        </SidebarFooter>
      </Sidebar>

      <MainCol>
        <TopBar>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <MobileOnly>
              <IconBtn
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Open navigation menu"
              >
                ☰
              </IconBtn>
            </MobileOnly>
            <GreetingGroup>
              <h1>{greeting}</h1>
              <p>{subtitle}</p>
            </GreetingGroup>
          </div>

          <TopActions>
            <IconBtn
              type="button"
              title="Notifications"
              aria-label="Notifications"
              onClick={() => setNoticeOpen((v) => !v)}
            >
              🔔
            </IconBtn>
            <Link to="/settings" title="Settings" aria-label="Settings">
              <IconBtn as="span">⚙</IconBtn>
            </Link>
            <ProfilePill to="/settings" title="Shreya Panekar">
              <Avatar>SP</Avatar>
              <span className="profile-name">Shreya Panekar</span>
            </ProfilePill>
          </TopActions>
        </TopBar>

        {noticeOpen && (
          <div
            style={{
              margin: '12px 24px 0',
              padding: '10px 14px',
              borderRadius: 12,
              background: 'var(--nb-surface)',
              border: '1px solid var(--nb-border)',
              fontSize: '0.86rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>No new alerts. Live transactions sync with /api/transaction.</span>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--nb-accent)',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Dismiss
            </button>
          </div>
        )}

        <ContentArea>{children}</ContentArea>
      </MainCol>
    </ShellWrap>
  );
}
