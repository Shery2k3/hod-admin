import { LoginData, LoginResponse } from "@/types/api";
import { api } from "@/lib/api";
import { toast } from "sonner";

export class AuthService {
  private static readonly TOKEN_KEY = "auth_token";
  private static readonly USER_KEY = "auth_user";

  // Login function
  static async login(credentials: LoginData): Promise<LoginResponse> {
    try {
      const response = await api.post<LoginResponse>(
        "/auth/login",
        credentials
      );

      if (response.data.token && response.data) {
        // Store token and user data in localStorage
        this.setToken(response.data.token);

        // Create a more complete user object with email
        // const userWithEmail = {
        //   ...response.data,
        //   email: "hod@example.com", // Include email from login credentials
        // };
        // this.setUser(userWithEmail);

        toast.success("Login successful");
        return response.data;
      } else {
        throw new Error(response.data.message || "Login failed");
      }
    } catch (error: any) {
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
        throw new Error(error.response.data.message);
      }
      toast.error("Login failed. Please try again....");
      throw new Error("Login failed. Please try again....");
    }
  }

  // Logout function
  static logout(): void {
    this.removeToken();
    this.removeUser();
    // Redirect to login page
    window.location.href = "/login";
  }

  // Token management
  static setToken(token: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(this.TOKEN_KEY, token);
    }
  }

  static getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  static removeToken(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(this.TOKEN_KEY);
    }
  }

  // User management
  static setUser(user: any): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    }
  }

  static getUser(): any | null {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem(this.USER_KEY);
      return user ? JSON.parse(user) : null;
    }
    return null;
  }

  static removeUser(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(this.USER_KEY);
    }
  }

  // Check if user is authenticated
  static async isAuthenticated(): Promise<boolean> {
    try {
      const response = await api.get("/admin/profile");
      return true;
    } catch {
      return false;
    }
  }

  static async changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    try {
      const response = await api.put("/admin/change-password", {
        currentPassword,
        newPassword,
      });

      if (response.data && response.data.success) {
        toast.success("Password changed successfully");
        return;
      }

      throw new Error(response.data?.message || "Failed to change password");
    } catch (error: any) {
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
        throw new Error(error.response.data.message);
      }
      toast.error(error.message || "Change password failed");
      throw new Error(error.message || "Change password failed");
    }
  }
}
