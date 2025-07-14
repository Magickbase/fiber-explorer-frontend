import BigNumber from 'bignumber.js';
import camelcaseKeys from 'camelcase-keys';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import localeData from 'dayjs/plugin/localeData';
import relativeTime from 'dayjs/plugin/relativeTime';
import updateLocale from 'dayjs/plugin/updateLocale';
import utc from 'dayjs/plugin/utc';
import weekday from 'dayjs/plugin/weekday';

dayjs.extend(relativeTime);
dayjs.extend(updateLocale);
dayjs.extend(utc);
dayjs.extend(duration);
dayjs.extend(weekday);
dayjs.extend(localeData);

dayjs.locale('en', {
  relativeTime: {
    future: 'in %s',
    past: '%s ago',
    s: '%d seconds',
    m: 'a minute',
    mm: '%d minutes',
    h: 'an hour',
    hh: '%d hours',
    d: 'a day',
    dd: '%d days',
    M: 'a month',
    MM: '%d months',
    y: 'a year',
    yy: '%d years',
  },
});

export { dayjs };

export const toCamelcase = <T>(object: unknown): T => {
  return JSON.parse(
    JSON.stringify(
      camelcaseKeys(object as Record<string, unknown>, {
        deep: true,
      }),
    ),
  ) as T;
};
type SnakeCase<S extends string> = S extends `${infer T}${infer U}`
  ? `${T extends Uppercase<T> ? '_' : ''}${Lowercase<T>}${SnakeCase<U>}`
  : S;

type ToSnakeCaseKeys<T> = T extends object
  ? {
      [K in keyof T as SnakeCase<string & K>]: T[K] extends object ? ToSnakeCaseKeys<T[K]> : T[K];
    }
  : T;

export function toSnakeCase<T>(obj: T): ToSnakeCaseKeys<T> {
  if (typeof obj !== 'object' || obj === null) {
    return obj as ToSnakeCaseKeys<T>;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => toSnakeCase(item)) as ToSnakeCaseKeys<T>;
  }

  const result: Record<string, unknown> = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const snakeKey = key
        .replace(/([A-Z])/g, '_$1')
        .toLowerCase()
        .replace(/^_/, '');
      result[snakeKey] = toSnakeCase(obj[key]);
    }
  }

  return result as ToSnakeCaseKeys<T>;
}

export const localeNumberString = (value: string | number, decimal?: number): string => {
  if (!value) return '0';

  if (typeof value === 'string') value = value.replace(/,/g, '');

  const origin = typeof value === 'string' || typeof value === 'number' ? new BigNumber(value) : value;
  const bigValue = origin.abs();
  if (bigValue.isNaN() || bigValue.isZero()) {
    return '0';
  }
  if (bigValue.isLessThan(1) && bigValue.abs().isGreaterThan(0)) {
    return `${decimal ? Number(value).toFixed(decimal) : value}`;
  }
  let text = (decimal ? bigValue.toFixed(decimal) : bigValue).toString(10);
  const pointIndex = text.indexOf('.');
  let offset = pointIndex === -1 ? text.length : pointIndex;
  while (offset > 3) {
    text = text
      .slice(0, offset - 3)
      .concat(',')
      .concat(text.slice(offset - 3));
    offset -= 3;
  }
  return origin.isNegative() ? `-${text}` : text;
};

export function trunkLongStr(str?: string, startLen = 8, endLen = 6) {
  if (!str) return '';
  if (startLen + endLen >= str.length) return str;
  return `${str.slice(0, startLen)}...${str.slice(-endLen)}`;
}

export function formatWithDecimal(value: bigint | string | number, decimal: number): string {
  if (!value) return '0';
  const bigValue = new BigNumber(value.toString());
  if (bigValue.isNaN()) {
    return '0';
  }
  return bigValue.dividedBy(new BigNumber(`1e${decimal}`)).toString();
}
