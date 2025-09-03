import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { AuthService } from "@/services/auth";
import { toast } from "sonner";

export interface UseLoginReturn {
  login: (email: string, password: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useLogin(): UseLoginReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { login: authLogin } = useAuth();

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      await authLogin(email, password);
      // Redirect to socials on successful login
      router.push("/menu");
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    isLoading,
    error,
  };
}

// removed old simulated changePassword in favor of useChangePassword hook

// New hook for changing password

export function useChangePassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const changePassword = async (currentPassword: string, newPassword: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await AuthService.changePassword(currentPassword, newPassword);
      toast.success("Password changed successfully");
    } catch (err: any) {
      setError(err.message || "Failed to change password");
      toast.error(err.message || "Failed to change password");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { changePassword, isLoading, error };
}
