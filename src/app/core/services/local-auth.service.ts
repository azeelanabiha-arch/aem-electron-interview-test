import { Injectable } from '@angular/core';
import PouchDB from 'pouchdb-browser';

import type { LoginRequest } from './auth.service';

interface LocalCredential {
  _id: string;
  _rev?: string;
  username: string;
  salt: string;
  passwordHash: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class LocalAuthService {
  private readonly database = new PouchDB<LocalCredential>('aem-local-auth');

  async saveCredentials(credentials: LoginRequest): Promise<void> {
    const username = this.normalizeUsername(credentials.username);
    const documentId = this.getDocumentId(username);
    const saltBytes = crypto.getRandomValues(new Uint8Array(16));
    const salt = this.bytesToBase64(saltBytes);
    const passwordHash = await this.hashPassword(
      credentials.password,
      saltBytes
    );

    let revision: string | undefined;

    try {
      const existing = await this.database.get(documentId);
      revision = existing._rev;
    } catch (error) {
      if (!this.isNotFoundError(error)) {
        throw error;
      }
    }

    await this.database.put({
      _id: documentId,
      _rev: revision,
      username,
      salt,
      passwordHash,
      updatedAt: new Date().toISOString()
    });
  }

  async validateCredentials(credentials: LoginRequest): Promise<boolean> {
    const username = this.normalizeUsername(credentials.username);

    try {
      const savedCredential = await this.database.get(
        this.getDocumentId(username)
      );
      const attemptedHash = await this.hashPassword(
        credentials.password,
        this.base64ToBytes(savedCredential.salt)
      );

      return attemptedHash === savedCredential.passwordHash;
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return false;
      }

      throw error;
    }
  }

  private normalizeUsername(username: string): string {
    return username.trim().toLowerCase();
  }

  private getDocumentId(username: string): string {
    return `user:${encodeURIComponent(username)}`;
  }

  private async hashPassword(
    password: string,
    salt: Uint8Array
  ): Promise<string> {
    const passwordKey = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );

    const hashBuffer = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt,
        iterations: 120000,
        hash: 'SHA-256'
      },
      passwordKey,
      256
    );

    return this.bytesToBase64(new Uint8Array(hashBuffer));
  }

  private bytesToBase64(bytes: Uint8Array): string {
    let binary = '';

    bytes.forEach(byte => {
      binary += String.fromCharCode(byte);
    });

    return btoa(binary);
  }

  private base64ToBytes(value: string): Uint8Array {
    return Uint8Array.from(atob(value), character => character.charCodeAt(0));
  }

  private isNotFoundError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'status' in error &&
      (error as { status: number }).status === 404
    );
  }
}
