/*
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/

import React from 'react';
import UserManagement from './pages/UserManagement'; // React Router를 사용하면 좋지만 시연을 위해 간단하게 바로 컴포넌트를 렌더링
import AccessMonitor from './pages/AccessMonitor';

function App() {
  return (
    <div className='App'>
      <header className='App-header'>
        <h1>스마트 출입 통제 시스템 관리자</h1>
      </header>
      <UserManagement />

      <AccessMonitor />
    </div>
  );
};

export default App;