import { describe, expect, test } from 'vitest';
import * as v from '../../index.ts';

describe('intersect Set and Map schemas', () => {
  test('merges Set schema branches', () => {
    const schema = v.intersect([
      v.set(v.string()),
      v.set(v.pipe(v.string(), v.minLength(2))),
    ]);
    const result = v.safeParse(schema, new Set(['ab', 'cd']));
    expect(result.success).toBe(true);
    expect(result.success && [...result.output]).toEqual(['ab', 'cd']);
  });

  test('merges shared Set property in objects', () => {
    const schema = v.intersect([
      v.object({ tags: v.set(v.string()) }),
      v.object({
        tags: v.set(v.pipe(v.string(), v.minLength(2))),
        id: v.number(),
      }),
    ]);
    const result = v.safeParse(schema, { tags: new Set(['ab']), id: 1 });
    expect(result.success).toBe(true);
    expect(result.success && result.output.id).toBe(1);
    expect(result.success && [...result.output.tags]).toEqual(['ab']);
  });

  test('merges Map schema branches', () => {
    const schema = v.intersect([
      v.map(v.string(), v.number()),
      v.map(v.string(), v.pipe(v.number(), v.minValue(0))),
    ]);
    const result = v.safeParse(schema, new Map([['a', 1]]));
    expect(result.success).toBe(true);
    expect(result.success && [...result.output]).toEqual([['a', 1]]);
  });

  test('merges async Set schema branches', async () => {
    const schema = v.intersectAsync([
      v.setAsync(v.string()),
      v.setAsync(v.pipe(v.string(), v.minLength(2))),
    ]);
    const result = await v.safeParseAsync(schema, new Set(['ab']));
    expect(result.success).toBe(true);
    expect(result.success && [...result.output]).toEqual(['ab']);
  });
});
