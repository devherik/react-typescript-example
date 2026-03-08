import apiClient, { type ApiError } from "./apiClient";

import type { User } from "../schemas/userSchemas";
import type { LoginCredentials, Token, Response } from "../schemas/authSchemas";

class AuthServer {
  static instance: AuthServer;

  private constructor() {}

  public static getInstance(): AuthServer {
    if (!AuthServer.instance) {
      AuthServer.instance = new AuthServer();
    }
    return AuthServer.instance;
  }

  public async login({
    credentials: credentials,
  }: {
    credentials: LoginCredentials;
  }): Promise<Token> {
    try {
      const response = await apiClient.post<Token>("/login", credentials);

      if (response.status !== 200) {
        throw new Error("Failed to authenticate");
      }
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      throw apiError;
    }
  }

  public async refreshToken(): Promise<Token> {
    try {
      const response = await apiClient.post<Token>("/hydrate");

      if (response.status !== 200) {
        throw new Error("Failed to refresh token");
      }
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      throw apiError;
    }
  }

  // TODO: add here, or refact, the endpoint to refresh the access token using the refresh token, if your backend supports it. This is a common practice to enhance security and user experience.

  public async fetchUser(): Promise<User> {
    try {
      const response = await apiClient.get<Response>(`/me`, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      return response.data.data as User;
    } catch (error) {
      const apiError = error as ApiError;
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
      throw apiError;
    }
  }
}

export default AuthServer.getInstance();
