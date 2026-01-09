# Research Guide: useActionState with React Hook Form and Zod

This comprehensive guide explains how `useActionState` works with React Hook Form and Zod validation, covering concepts from basics to production implementation.

---

## Table of Contents

1. [What is useActionState?](#what-is-useactionstate)
2. [Purpose and Benefits](#purpose-and-benefits)
3. [Integration with Server Actions](#integration-with-server-actions)
4. [React Hook Form with Server-based Submissions](#react-hook-form-with-server-based-submissions)
5. [Zod Schema-based Validation](#zod-schema-based-validation)
6. [Complete Example](#complete-example)
7. [Best Practices](#best-practices)

---

## What is useActionState?

`useActionState` is a React 19 hook that helps manage the state of form actions and async operations. It's particularly powerful for forms that need to:

- Submit data asynchronously
- Handle loading states
- Display server-side validation errors
- Show success/error messages

### Basic Syntax

```typescript
const [state, formAction, isPending] = useActionState(actionFunction, initialState);
```

**Parameters:**
- `actionFunction`: An async function that processes the form data
- `initialState`: The initial state object

**Returns:**
- `state`: The current state (includes success, errors, messages, etc.)
- `formAction`: Function to trigger the action (used with forms)
- `isPending`: Boolean indicating if the action is in progress

---

## Purpose and Benefits

### 1. **Unified State Management**
Instead of managing multiple `useState` hooks for loading, errors, and success states, `useActionState` consolidates everything:

```typescript
// ❌ Old way - Multiple states
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);
const [success, setSuccess] = useState(false);

// ✅ New way - Single state
const [state, formAction, isPending] = useActionState(loginAction, {
  success: false
});
```

### 2. **Built-in Loading State**
No need to manually track when an action starts and ends:

```typescript
{isPending && <Loader2 className="animate-spin" />}
```

### 3. **Progressive Enhancement**
Forms work even without JavaScript, making them more resilient and accessible.

### 4. **Server-side Validation Integration**
Seamlessly handle validation errors from your backend API.

---

## Integration with Server Actions

While `useActionState` was primarily designed for Next.js server actions, it works perfectly with client-side async functions that call APIs.

### Action Function Structure

```typescript
async function loginAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    // 1. Extract data from FormData
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // 2. Validate (client-side)
    const validatedData = loginSchema.parse({ email, password });

    // 3. Call API
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validatedData),
    });

    // 4. Handle response
    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        message: errorData.message,
        errors: errorData.errors,
      };
    }

    const data = await response.json();
    
    return {
      success: true,
      message: 'Login successful!',
      data: data,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'An error occurred',
    };
  }
}
```

### Key Points:
- **First parameter** is always the previous state
- **Second parameter** is the FormData object
- **Return value** must match your state type
- Always return a state object, even on errors

---

## React Hook Form with Server-based Submissions

React Hook Form provides excellent client-side validation and form management. When combined with `useActionState`, you get:

1. ✅ Client-side validation (instant feedback)
2. ✅ Server-side validation (security)
3. ✅ Loading states
4. ✅ Error handling

### Integration Pattern

```typescript
export default function LoginPage() {
  // 1. Set up useActionState
  const [state, formAction, isPending] = useActionState(
    loginAction, 
    { success: false }
  );

  // 2. Set up React Hook Form
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema), // Client-side validation
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // 3. Handle server errors
  useEffect(() => {
    if (state.errors) {
      Object.entries(state.errors).forEach(([field, messages]) => {
        form.setError(field as keyof LoginFormData, {
          type: 'server',
          message: messages[0],
        });
      });
    }
  }, [state.errors, form]);

  // 4. Submit handler
  const onSubmit = async (data: LoginFormData) => {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    formAction(formData); // Trigger the action
  };

  // 5. Render form
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* Form fields */}
      </form>
    </Form>
  );
}
```

### Why This Works Well:

1. **RHF handles client validation** - Users get instant feedback
2. **useActionState handles submission** - Clean loading/error states
3. **Server errors sync back to form** - Via `setError()` in useEffect
4. **Type-safe throughout** - TypeScript ensures correctness

---

## Zod Schema-based Validation

Zod provides runtime type validation that works on both client and server. This is crucial for security and data integrity.

### Creating Schemas

```typescript
import { z } from 'zod';

// Login schema
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
});

// Register schema with password confirmation
export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .regex(/^[a-zA-Z\\s]+$/, 'Name can only contain letters'),
    email: z
      .string()
      .email('Please enter a valid email address'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/,
        'Password must contain uppercase, lowercase, and number'
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'], // Error appears on confirmPassword field
  });

// Infer TypeScript types
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
```

### Using with React Hook Form

```typescript
const form = useForm<LoginFormData>({
  resolver: zodResolver(loginSchema), // Automatic validation
  defaultValues: {
    email: '',
    password: '',
  },
});
```

### Using in Actions (Server-side)

```typescript
async function loginAction(prevState: ActionState, formData: FormData) {
  try {
    const rawData = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

    // Validate - will throw if invalid
    const validatedData = loginSchema.parse(rawData);

    // Use validatedData safely
    // ...
  } catch (error: any) {
    if (error.name === 'ZodError') {
      // Format Zod errors for the UI
      const fieldErrors: Record<string, string[]> = {};
      error.errors.forEach((err: any) => {
        const field = err.path[0];
        if (!fieldErrors[field]) fieldErrors[field] = [];
        fieldErrors[field].push(err.message);
      });

      return {
        success: false,
        message: 'Validation failed',
        errors: fieldErrors,
      };
    }
  }
}
```

---

## Complete Example

Here's a minimal but complete example combining all three:

```typescript
// schemas.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password too short'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// actions.ts
import { ActionState } from './types';

export async function loginAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const data = loginSchema.parse({
      email: formData.get('email'),
      password: formData.get('password'),
    });

    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      return { success: false, message: 'Login failed' };
    }

    return { success: true, message: 'Welcome back!' };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

// LoginPage.tsx
import { useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    { success: false }
  );

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (data: LoginFormData) => {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    formAction(formData);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <input {...form.register('email')} disabled={isPending} />
      {form.formState.errors.email && (
        <p>{form.formState.errors.email.message}</p>
      )}
      
      <input {...form.register('password')} type="password" disabled={isPending} />
      {form.formState.errors.password && (
        <p>{form.formState.errors.password.message}</p>
      )}

      <button type="submit" disabled={isPending}>
        {isPending ? 'Loading...' : 'Login'}
      </button>

      {state.message && <p>{state.message}</p>}
    </form>
  );
}
```

---

## Best Practices

### 1. **Always Validate on Server**
Never trust client-side validation alone:

```typescript
// ✅ Good - Validate in action
async function loginAction(prevState, formData) {
  const validatedData = loginSchema.parse(data); // Throws if invalid
  // ...
}
```

### 2. **Handle All Error Types**
```typescript
try {
  // ...
} catch (error: any) {
  if (error.name === 'ZodError') {
    // Handle validation errors
  } else if (error.name === 'NetworkError') {
    // Handle network errors
  } else {
    // Handle unexpected errors
  }
}
```

### 3. **Provide User Feedback**
```typescript
// Show loading state
{isPending && <Loader />}

// Show errors
{state.errors && <ErrorMessage errors={state.errors} />}

// Show success
{state.success && <SuccessMessage message={state.message} />}
```

### 4. **Type Everything**
```typescript
interface ActionState {
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
  data?: any;
}
```

### 5. **Reset Form After Success**
```typescript
useEffect(() => {
  if (state.success) {
    form.reset();
    // or redirect
  }
}, [state.success, form]);
```

---

## Summary

The combination of **useActionState**, **React Hook Form**, and **Zod** provides:

✅ Clean, maintainable code  
✅ Type-safe forms  
✅ Client and server validation  
✅ Excellent UX with loading states  
✅ Easy error handling  
✅ Progressive enhancement  

This pattern is production-ready and scales well for complex applications.
