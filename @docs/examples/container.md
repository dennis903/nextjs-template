# Container Pattern Example: Login Feature

This document demonstrates how to implement a feature using the **Container-Presenter-Hook** pattern. We use a Login feature as the standard example.

## File Structure context

```bash
src/containers/Login/
├── Login.container.tsx             # Entry Point
├── hook/
│   └── useLogin.ts                 # Business Logic
├── api/
│   └── login.api.ts                # API Definitions
└── presenter/
    ├── module/
    │   └── Login.presenter.module.tsx      # Layout & Composition
    └── micro/
        └── LoginButton.presenter.micro.tsx # Atomic Parts
```

## 1. Container (\*.container.tsx)

The Container acts as the Controller. It ties the Logic (Hook) and the View (Presenter) together.

- Responsibility: Execute Hook, Pass data/handlers to Presenter.
- Restricted: No <div>, no styling, no direct API calls.

### Client

```typescript
// src/containers/login/Login.container.tsx
"use client";

import { useLogin } from './hook/useLogin';
import { LoginPresenterModule } from './presenter/module/Login.presenter.module';

export const LoginContainer = () => {
  // 1. Get Logic & State
  const {
    email,
    password,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
    isLoading
  } = useLogin();

  const vProps = {
    email,
    password,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
    isLoading
  };

  // 2. Inject into Presenter
  return (
    <LoginPresenterModule {...vProps} />
  );
};
```

### Server

```typescript
// src/containers/login/Login.container.tsx

import { fetchGetUser } from './api/login.api.ts';
import { LoginPresenterModule } from './presenter/module/Login.presenter.module';
import ErrorComponent from '@/components/Error';

export const LoginContainer = async () => {
  const res = await fetchGetUser();
  const data = await res.json();

  if (!data) {
    return <ErrorComponent />
  }

  const vProps = {
    name: data.name,
    email: data.email,
    avatarUrl: data["avatar_url"]
  };

  // 2. Inject into Presenter
  return (
    <LoginPresenterModule {...vProps} />
  );
};
```

## 2. Hook (hook/\*.ts) - Only Client

The Hook manages Business Logic & State.

- Responsibility: `useState`, `useEffect`, Event Handlers, API integration.

```typescript
'use client';

import { type ChangeEvent, useState } from 'react';

import { fetchPostLogin } from './api/login.api.ts';

interface IUseLoginReturn {
  email: string;
  password: string;
  isLoading: boolean;
  handleEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handlePasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
}

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      await fetchPostLogin({
        email,
        password,
      });
      // Navigate or Toast logic...
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value);

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) =>
    setPassword(e.target.value);

  return {
    email,
    password,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
    isLoading,
  };
};
```

## 3. Presenter Layer

### A - Module

The Module constructs the page layout. It creates the structure using HTML elements and Micro components.

```typescript
// src/containers/login/presenter/module/Login.presenter.module.tsx
import {type ChangeEvent} from 'react';
import { LoginButtonMicro } from '../micro/LoginButton.presenter.micro';

interface ILoginPresenterModuleProps {
  email: string;
  password: string;
  isLoading: boolean;
  handleEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handlePasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
}

export const LoginPresenterModule = (props: ILoginPresenterModuleProps) => {
  return (
    <div className="login-layout">
      <h1>Sign In</h1>
      <input value={props.email} />
      {/* ... inputs ... */}

      {/* ✅ Use Micro Component HERE */}
      <LoginButtonMicro onClick={props.handleSubmit} />
    </div>
  );
};
```

### B - Micro

```typescript
// src/containers/login/presenter/micro/LoginButton.presenter.micro.tsx
interface ILoginButtonMicroProps {
  onClick: () => void;
}

export const LoginButtonMicro = (props: ILoginButtonMicroProps) => {
  return (
    <button className="login-btn" onClick={props.onClick}>
      Login Now
    </button>
  );
};
```

## 4. API Layer

Defines the fetch functions.

```typescript
// src/containers/login/api/login.api.ts
export const fetchPostLogin = async (data: {
  email: string;
  password: string;
}) => {
  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Login Failed');
    }

    return await res.json();
  } catch (err) {
    console.error(`Fetch Error: ${err}`);
    throw err;
  }
};
```
