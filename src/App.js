import React from 'react';
import { HashRouter as Router, Switch, Route } from 'react-router-dom';
import { NexaThemeProvider } from './context/ThemeContext';
import { GlobalStyles } from './global';
import BankShell from './components/Layout/BankShell';
import Home from './components/Home/Home';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import Cards from './pages/Cards';
import Settings from './pages/Settings';
import Login from './pages/Login';

function App() {
  return (
    <NexaThemeProvider>
      <GlobalStyles />
      <Router>
        <Switch>
          <Route path="/login">
            <Login />
          </Route>
          <Route>
            <BankShell>
              <Switch>
                <Route exact path="/">
                  <Home />
                </Route>
                <Route path="/transactions">
                  <Transactions />
                </Route>
                <Route path="/db">
                  <Transactions />
                </Route>
                <Route path="/analytics">
                  <Analytics />
                </Route>
                <Route path="/cards">
                  <Cards />
                </Route>
                <Route path="/settings">
                  <Settings />
                </Route>
              </Switch>
            </BankShell>
          </Route>
        </Switch>
      </Router>
    </NexaThemeProvider>
  );
}

export default App;
