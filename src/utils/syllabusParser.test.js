import { describe, it, expect } from 'vitest';
import { parseSyllabus } from './syllabusParser';

describe('parseSyllabus', () => {
  it('should return empty arrays for null or empty input', () => {
    const result = parseSyllabus(null);
    expect(result.schedule).toEqual([]);
    expect(result.tasks).toEqual([]);

    const result2 = parseSyllabus('');
    expect(result2.schedule).toEqual([]);
    expect(result2.tasks).toEqual([]);
  });

  it('should extract schedule info', () => {
    const text = 'Class meets MWF 10:00am-11:00am.';
    const result = parseSyllabus(text);
    expect(result.schedule.length).toBeGreaterThan(0);
    expect(result.schedule[0].rawTimeInfo).toContain('MWF 10:00am-11:00am');
  });

  it('should extract tasks/deliverables info', () => {
    const text = 'Assignment 1 due Jan 15. Final exam on May 10.';
    const result = parseSyllabus(text);
    expect(result.tasks.length).toBe(2);
    expect(result.tasks[0].rawTaskInfo.toLowerCase()).toContain('due jan 15');
    expect(result.tasks[1].rawTaskInfo.toLowerCase()).toContain('exam on may 10');
  });
  
  it('should handle complex text', () => {
    const text = `
      Welcome to CS 101.
      Lectures are Tuesday/Thursday 1:00 PM - 2:30 PM.
      Project 1 is due Oct 12th.
      Quiz 2 due 11/15.
    `;
    const result = parseSyllabus(text);
    expect(result.schedule.length).toBeGreaterThan(0);
    expect(result.tasks.length).toBeGreaterThan(0);
  });
});
