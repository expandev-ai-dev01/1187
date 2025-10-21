/**
 * @module core/contexts/auth/types
 * @summary Type definitions for authentication context
 * @domain core
 * @category authentication
 */

export interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
  permissions?: string[];
}

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
}
