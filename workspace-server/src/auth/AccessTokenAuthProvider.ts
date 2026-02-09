/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { google, type Auth } from 'googleapis';
import type { AuthProvider } from './AuthProvider';

const ACCESS_TOKEN_ENV_VAR = 'GOOGLE_WORKSPACE_ACCESS_TOKEN';
const ACCESS_TOKEN_EXPIRY_ENV_VAR = 'GOOGLE_WORKSPACE_ACCESS_TOKEN_EXPIRY_DATE';

function parseOptionalExpiryDate(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

/**
 * AuthProvider that reads a short-lived access token from environment variables.
 *
 * This server does not store, refresh, or otherwise manage tokens.
 */
export class AccessTokenAuthProvider implements AuthProvider {
  private client: Auth.OAuth2Client;

  constructor() {
    this.client = new google.auth.OAuth2();
  }

  async getAuthenticatedClient(): Promise<Auth.OAuth2Client> {
    const accessToken = process.env[ACCESS_TOKEN_ENV_VAR];
    if (!accessToken) {
      throw new Error(
        `Missing ${ACCESS_TOKEN_ENV_VAR}. The host must provide a valid Google OAuth access token to the server process.`,
      );
    }

    const expiryDate = parseOptionalExpiryDate(process.env[ACCESS_TOKEN_EXPIRY_ENV_VAR]);

    this.client.setCredentials({
      access_token: accessToken,
      expiry_date: expiryDate,
      token_type: 'Bearer',
    });

    return this.client;
  }
}
