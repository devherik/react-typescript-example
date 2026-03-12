import apiClient, { type ApiError } from "./apiClient";

import type {
  User,
  UpdateUser,
  UpdateUserPassword,
} from "../schemas/userSchemas";
import { UserSchema } from "../schemas/userSchemas";
import type { LoginCredentials, Token, Response } from "../schemas/authSchemas";
import { TokenSchema } from "../schemas/authSchemas";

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
      const result = TokenSchema.parse(response.data);
      return result;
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
      const result = TokenSchema.parse(response.data);
      return result;
    } catch (error) {
      const apiError = error as ApiError;
      throw apiError;
    }
  }

  public async fetchUser(): Promise<User> {
    try {
      const response = await apiClient.get<Response>(`/me`, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      const result = UserSchema.parse(response.data.data);
      return result;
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

  public async updateUser({
    userData,
  }: {
    userData: UpdateUser;
  }): Promise<User> {
    try {
      const response = await apiClient.patch<Response>(
        `/users/${userData.id}`,
        userData,
      );

      if (response.status !== 200) {
        throw new Error("Failed to update user");
      }
      const result = UserSchema.parse(response.data.data);
      return result;
    } catch (error) {
      const apiError = error as ApiError;
      throw apiError;
    }
  }

  public async updateUserPassword({
    passwordData,
  }: {
    passwordData: UpdateUserPassword;
  }): Promise<void> {
    try {
      const response = await apiClient.patch<Response>(
        `/users/${passwordData.id}/password`,
        passwordData,
      );

      if (response.status !== 200) {
        throw new Error("Failed to update user password");
      }
    } catch (error) {
      const apiError = error as ApiError;
      throw apiError;
    }
  }

  public async deleteUser({ userId }: { userId: string }): Promise<void> {
    try {
      const response = await apiClient.delete<Response>(`/users/${userId}`);

      if (response.status !== 200) {
        throw new Error("Failed to delete user");
      }
    } catch (error) {
      const apiError = error as ApiError;
      throw apiError;
    }
  }
}

export default AuthServer.getInstance();
