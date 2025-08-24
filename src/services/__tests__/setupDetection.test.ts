import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SetupDetectionService } from '../setupDetection';

describe('SetupDetectionService', () => {
  let service: SetupDetectionService;

  beforeEach(() => {
    // Clear localStorage
    localStorage.clear();
    // Reset singleton instance
    (SetupDetectionService as any).instance = null;
    service = SetupDetectionService.getInstance();
  });

  describe('isSetupRequired', () => {
    it('should return true when no Convex URL is present', () => {
      // Mock import.meta.env
      vi.stubGlobal('import', {
        meta: {
          env: {
            VITE_CONVEX_URL: undefined
          }
        }
      });

      const result = service.isSetupRequired();
      expect(result).toBe(true);
    });

    it('should return false when Convex URL exists and first run is completed', () => {
      vi.stubGlobal('import', {
        meta: {
          env: {
            VITE_CONVEX_URL: 'https://test.convex.cloud'
          }
        }
      });
      
      localStorage.setItem('meta-app-first-run-completed', 'true');
      
      const result = service.isSetupRequired();
      expect(result).toBe(false);
    });
  });

  describe('detectSetupStatus', () => {
    it('should detect missing Convex URL', async () => {
      vi.stubGlobal('import', {
        meta: {
          env: {
            VITE_CONVEX_URL: undefined
          }
        }
      });

      const status = await service.detectSetupStatus();
      
      expect(status.isConfigured).toBe(false);
      expect(status.hasConvexUrl).toBe(false);
      expect(status.missingConfigs).toContain('Convex URL');
    });
  });

  describe('saveConfiguration', () => {
    it('should save configuration to localStorage', () => {
      const config = {
        convexUrl: 'https://test.convex.cloud',
        apiKey: 'test-key'
      };

      const result = service.saveConfiguration(config);
      
      expect(result).toBe(true);
      
      const saved = localStorage.getItem('meta-app-config');
      expect(saved).toBeTruthy();
      expect(JSON.parse(saved!)).toEqual(config);
    });
  });
});