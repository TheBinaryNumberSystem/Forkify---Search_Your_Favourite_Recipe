import { async } from 'regenerator-runtime';
import { TIMEOUT_SEC } from './config';

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

export const AJAX = async function (url, uploadData = undefined) {
  try {
    const fetchPro = uploadData
      ? fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(uploadData),
        })
      : fetch(url);
    const res = await Promise.race([fetchPro, timeout(TIMEOUT_SEC)]);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} (${res.status})`);
    return data;
  } catch (err) {
    throw err;
  }
};

/**
 * Format a numeric ingredient quantity into a readable mixed fraction string.
 * @param {number|null|undefined} value
 * @returns {string}
 */
export const formatQuantity = function (value) {
  if (!value || Number.isNaN(value)) return '';

  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);
  let whole = Math.trunc(abs);
  const rem = abs - whole;

  if (rem < 1e-4) return `${sign}${whole}`;

  for (let den = 2; den <= 20; den++) {
    const num = Math.round(rem * den);
    if (Math.abs(rem - num / den) < 0.005) {
      if (num === 0) return `${sign}${whole}`;
      if (num === den) return `${sign}${whole + 1}`;
      return whole > 0 ? `${sign}${whole} ${num}/${den}` : `${sign}${num}/${den}`;
    }
  }

  return `${sign}${Number(abs.toFixed(2))}`;
};

/*
export const getJSON = async function (url) {
  try {
    const fetchPro = fetch(url);
    const res = await Promise.race([fetchPro, timeout(TIMEOUT_SEC)]);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} (${res.status})`);
    return data;
  } catch (err) {
    throw err;
  }
};

export const sendJSON = async function (url, uploadData) {
  try {
    const fetchPro = fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(uploadData),
    });

    const res = await Promise.race([fetchPro, timeout(TIMEOUT_SEC)]);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} (${res.status})`);
    return data;
  } catch (err) {
    throw err;
  }
};
*/
