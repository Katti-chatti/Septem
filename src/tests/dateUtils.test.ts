import {
  getMonday,
  getWeekDays,
  changeWeek,
  formatDateKey,
  getISOWeekNumber,
} from "../utils/dateUtils";

// Testing function that returns the Monday of a given week
describe("getMonday", () => {
  it("should return Monday when given a Wednesday", () => {
    const date = new Date(2026, 10, 25);

    const result = getMonday(date);

    expect(result).toEqual(new Date(2026, 10, 23));
  });

  it("should return the same Monday when given a Monday", () => {
    const date = new Date(2026, 10, 23);

    const result = getMonday(date);

    expect(result).toEqual(new Date(2026, 10, 23));
  });

  it("should not modify the original date", () => {
    const date = new Date(2026, 10, 25);
    const originalDate = new Date(date);

    getMonday(date);

    expect(date).toEqual(originalDate);
  });
});

// Testing the function that returns all days of the week
describe("getWeekDays", () => {
  it("should return exactly seven days", () => {
    const date = new Date(2026, 10, 25);

    const result = getWeekDays(date);

    expect(result).toHaveLength(7);
  });

  it("should start on Monday and end on Sunday", () => {
    const date = new Date(2026, 10, 25);

    const result = getWeekDays(date);

    expect(result[0]).toEqual(new Date(2026, 10, 23));
    expect(result[6]).toEqual(new Date(2026, 10, 29));
  });

  it("should return consecutive days", () => {
    const date = new Date(2026, 10, 25);

    const result = getWeekDays(date);

    for (let i = 1; i < result.length; i++) {
      const difference = result[i].getDate() - result[i - 1].getDate();

      expect(difference).toBe(1);
    }
  });
});

// Testing the week changing function
describe("changeWeek", () => {
  it("should move forward by seven days", () => {
    const date = new Date(2026, 10, 23);

    const result = changeWeek(date, 1);

    expect(result).toEqual(new Date(2026, 10, 30));
  });

  it("should move backwards by seven days", () => {
    const date = new Date(2026, 10, 23);

    const result = changeWeek(date, -1);

    expect(result).toEqual(new Date(2026, 10, 16));
  });

  it("should not modify the original date", () => {
    const date = new Date(2026, 10, 23);
    const originalDate = new Date(date);

    changeWeek(date, 1);

    expect(date).toEqual(originalDate);
  });
});

// Testing the date formatting function
describe("formatDateKey", () => {
  it("should format a date as YYYY-MM-DD", () => {
    const date = new Date(2026, 10, 25);

    const result = formatDateKey(date);

    expect(result).toBe("2026-11-25");
  });

  it("should add leading zeros to single-digit months and days", () => {
    const date = new Date(2026, 0, 5);

    const result = formatDateKey(date);

    expect(result).toBe("2026-01-05");
  });

  it("should correctly format the first day of a year", () => {
    const date = new Date(2027, 0, 1);

    const result = formatDateKey(date);

    expect(result).toBe("2027-01-01");
  });
});

// Testing the function that calculates the ISO week number
describe("getISOWeekNumber", () => {
  it("should return week 1 for January 1, 2026", () => {
    const date = new Date(2026, 0, 1);

    expect(getISOWeekNumber(date)).toBe(1);
  });

  it("should return week 53 for December 31, 2026", () => {
    const date = new Date(2026, 11, 31);

    expect(getISOWeekNumber(date)).toBe(53);
  });

  it("should return week 53 for January 1, 2027", () => {
    const date = new Date(2027, 0, 1);

    expect(getISOWeekNumber(date)).toBe(53);
  });

  it("should return week 1 for January 4, 2027", () => {
    const date = new Date(2027, 0, 4);

    expect(getISOWeekNumber(date)).toBe(1);
  });
});
