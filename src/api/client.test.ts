import { describe, it, expect } from 'vitest';
import { apiClient } from './client';

describe('apiClient', () => {
  it('has correct default baseURL', () => {
    expect(apiClient.defaults.baseURL).toBe('/api');
  });

  it('has JSON content-type header', () => {
    expect(apiClient.defaults.headers['Content-Type']).toBe('application/json');
  });

  it('has 10 second timeout', () => {
    expect(apiClient.defaults.timeout).toBe(10000);
  });
});
