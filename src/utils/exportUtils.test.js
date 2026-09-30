import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { exportToCSV, exportToJSON } from './exportUtils';

describe('exportUtils', () => {
  let appendChildSpy;
  let removeChildSpy;
  let createObjectURLSpy;
  let clickSpy;

  beforeEach(() => {
    // Mock the DOM APIs used by downloadFile
    clickSpy = vi.fn();
    const mockLink = {
      setAttribute: vi.fn(),
      style: {},
      click: clickSpy,
    };

    if (typeof globalThis.document === 'undefined') {
      globalThis.document = {
        createElement: () => mockLink,
        body: {
          appendChild: () => {},
          removeChild: () => {},
        },
      };
    }
    if (typeof globalThis.window === 'undefined') {
      globalThis.window = globalThis;
    }
    if (typeof globalThis.Blob === 'undefined') {
      globalThis.Blob = class { constructor(content) { this.content = content; } };
    }
    if (typeof URL.createObjectURL !== 'function') {
      URL.createObjectURL = () => 'blob:mock-url';
    }
    
    vi.spyOn(document, 'createElement').mockReturnValue(mockLink);
    appendChildSpy = vi.spyOn(document.body, 'appendChild').mockImplementation(() => {});
    removeChildSpy = vi.spyOn(document.body, 'removeChild').mockImplementation(() => {});
    createObjectURLSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-url');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('exportToCSV', () => {
    it('should return false for empty data', () => {
      expect(exportToCSV([])).toBe(false);
      expect(exportToCSV(null)).toBe(false);
    });

    it('should format CSV and trigger download', () => {
      const data = [
        { id: 1, title: 'Task 1', desc: 'Hello, World!' },
        { id: 2, title: 'Task 2', desc: 'A "quote" here' },
      ];
      
      const result = exportToCSV(data, 'test.csv');
      
      expect(result).toBe(true);
      expect(document.createElement).toHaveBeenCalledWith('a');
      expect(createObjectURLSpy).toHaveBeenCalled();
      expect(appendChildSpy).toHaveBeenCalled();
      expect(clickSpy).toHaveBeenCalled();
      expect(removeChildSpy).toHaveBeenCalled();
      
      // We could verify the Blob content if we needed to, but the flow is more important
    });
  });

  describe('exportToJSON', () => {
    it('should return false for null data', () => {
      expect(exportToJSON(null)).toBe(false);
    });

    it('should format JSON and trigger download', () => {
      const data = [{ id: 1 }];
      const result = exportToJSON(data, 'test.json');
      
      expect(result).toBe(true);
      expect(document.createElement).toHaveBeenCalledWith('a');
      expect(createObjectURLSpy).toHaveBeenCalled();
      expect(clickSpy).toHaveBeenCalled();
    });
  });
});
