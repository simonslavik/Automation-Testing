import {test, expect} from '@playwright/test';
import {f1, f2} from './demo/test.js';

test('test f1 function', async () => {
    const result = f1();
    expect(result).toBe('hello');
});

test('test f2 function', async () => {
    const result = f2();
    expect(result).toBe('world');
});

