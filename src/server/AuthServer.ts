import apiClient, { type ApiError } from "./apiClient";

import type { User } from "../schemas/userSchemas";
import type { LoginCredentials, Token } from "../schemas/authSchemas";

class AuthServer {
  static instance: AuthServer;

  private constructor() { }

  public static getInstance(): AuthServer {
    if (!AuthServer.instance) {
      AuthServer.instance = new AuthServer();
    }
    return AuthServer.instance;
  }

  public async login({
    credentials: { email, password },
  }: {
    credentials: LoginCredentials;
  }): Promise<Token> {
    try {
      // Prepare form data for OAuth2 password grant
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);
      formData.append("grant_type", "password");

      const response = await apiClient.post<Token>(
        "/login",
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Accept: "application/json",
          },
        },
      );

      if (response.status !== 200) {
        throw new Error("Failed to authenticate");
      }
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      console.error("Error logging in:", apiError);
      throw apiError;
    }
  }

  public async refreshToken(refreshToken: string): Promise<Token> {
    try {
      const formData = new URLSearchParams();
      formData.append("refresh_token", refreshToken);
      formData.append("grant_type", "refresh_token");

      const response = await apiClient.post<Token>(
        "/hydrate",
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Accept: "application/json",
          },
        },
      );

      if (response.status !== 200) {
        throw new Error("Failed to refresh token");
      }
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      console.error("Error refreshing token:", apiError);
      throw apiError;
    }
  }

  public async fetchUser(): Promise<User> {
    try {
      const response = await apiClient.get<User>(`/me`, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      console.error("Error fetching user:", apiError);
      throw apiError;
    }
  }

  public async logout(): Promise<void> {
    try {
      // Call logout endpoint to invalidate session/cookie on the server
      await apiClient.post("/logout", null, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      console.log("Session successfully cleared on the server.");
    } catch (error) {
      const apiError = error as ApiError;
      console.error("Error during server logout:", apiError);
    }
  }
}

export default AuthServer.getInstance();
