
import { describe, it, expect, vi, afterEach } from 'vitest';
import { getClasses } from './classesService';

describe('getClasses', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and returns fitness classes successfully', async () => {
    const mockClasses = [
      {
        id: 1,
        name: 'Fitness Class',
        description: 'A fitness session',
        trainer: 'John',
        date: '2027-01-10',
        time: '10:00',
        duration: 60,
        difficulty: 'Beginner',
        capacity: 20,
        bookedCount: 5,
      },
    ];

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockClasses,
    } as Response);

    const result = await getClasses();

    expect(fetchMock).toHaveBeenCalledWith(
  `${import.meta.env.BASE_URL}data/classes.json`
);
    expect(result).toEqual(mockClasses);
    expect(result).toHaveLength(1);
  });

  it('throws an error when fetching classes fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
    } as Response);

    await expect(getClasses()).rejects.toThrow(
      'Failed to fetch fitness classes'
    );
  });
});
