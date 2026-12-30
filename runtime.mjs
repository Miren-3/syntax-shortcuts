const c = console;
export const log = (...i) => c.info(...i);
export const err = (...e) => c.error(...e);
export const onerror = (m, u, line, col, e) => err(`${m}\n@ ${line}:${col} of ${u}\n`, e);
export const sleep = ms => new Promise(r => setTimeout(r, ms));// "await" is needed in front of sleep
export const cp = txt => navigator.clipboard.writeText(String(txt));
export const rand = (min = 0, max = 1) => Math.random() * (max - min + 1) + min;
export const randint = (min = 0, max = 1) => Math.floor(Math.random() * (max - min + 1)) + min;
export const capitalize = (s = "a", pos = 0, type = "char") => type === "char" ? s.charAt(pos).toUpperCase() + s.slice(pos+1) : (type === "line") ? s.toUpperCase() : err("Unknown type given in function capitalize(). Available are 'char' and 'line'");
export const uncapitalize = (s = "a", pos = 0, type = "char") => type === "char" ? s.charAt(pos).toLowerCase() + s.slice(pos+1) : (type === "line") ? s.toLowerCase() : err("Unknown type given in function uncapitalize(). Available are 'char' and 'line'");
export const timeout = (ms, msg = "Timed out") => new Promise((_, reject) => setTimeout(() => reject(new Error(msg)), ms));
export const lerp = (a, b, t) => a + (b - a) * t;
export const larp = (a, b, t) => lerp(a, b, t);  //for funnies
export const retry = async (fn, attempts = 3, delay = 500) => {
    for (let i = 0; i < attempts; i++) {
        try { return await fn(); } catch (e) { if (i === attempts - 1) throw e; await sleep(delay);}
    }
};
export const once = fn => {
  let called = false;
  let result;

  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
};
