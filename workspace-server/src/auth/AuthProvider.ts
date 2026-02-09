/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Auth } from 'googleapis';

/**
 * Minimal auth interface for the Workspace MCP server.
 *
 * This repo intentionally does not implement interactive OAuth.
 * Hosts (like the Aasure app) are responsible for obtaining and refreshing
 * tokens and providing a short-lived access token to this server.
 */
export interface AuthProvider {
  getAuthenticatedClient(): Promise<Auth.OAuth2Client>;
}
