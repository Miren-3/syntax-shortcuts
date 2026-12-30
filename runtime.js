const w = window;
const c = console;
const d = document;
w.log = (...i) => c.info(...i);
w.err = (...e) => c.error(...e);
w.onerror = (m, u, line, col, e) => err(`${m}\n@ ${line}:${col} of ${u}\n`, e);
w.rld = () => location.reload();
w.sleep = ms => new Promise(r => setTimeout(r, ms)); // "await" is needed in front of sleep
w.$ = s => d.querySelector(s);
w.$$ = s => d.querySelectorAll(s);
w.$id = id => d.getElementById(id);
w.cp = txt => navigator.clipboard.writeText(String(txt));
w.store = { get: k => { try { localStorage.getItem(k); } catch (e) { err(e) } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { err(e) } }, del: k => { try { localStorage.removeItem(k) } catch (e) { err(e) } }, cls: x => localStorage.clear() };
w.rand = (min = 0, max = 1) => Math.random() * (max - min + 1) + min;
w.randint = (min = 0, max = 1) => Math.floor(Math.random() * (max - min + 1)) + min;
w.capitalize = (s = "a", pos = 0, type = "char") => type === "char" ? s.charAt(pos).toUpperCase() + s.slice(pos+1) : (type === "line") ? s.toUpperCase() : err("Unknown type given in function capitalize(). Available are 'char' and 'line'");
w.uncapitalize = (s = "a", pos = 0, type = "char") => type === "char" ? s.charAt(pos).toLowerCase() + s.slice(pos+1) : (type === "line") ? s.toLowerCase() : err("Unknown type given in function uncapitalize(). Available are 'char' and 'line'");
w.timeout = (ms, msg = "Timed out") => new Promise((_, reject) => setTimeout(() => reject(new Error(msg)), ms));
w.lerp = (a, b, t) => a + (b - a) * t;
w.larp = (a, b, t) => lerp(a, b, t); //for funnies
w.retry = async (fn, attempts = 3, delay = 500) => {
    for (let i = 0; i < attempts; i++) {
        try { return await fn(); } catch (e) { if (i === attempts - 1) throw e; await sleep(delay);}
    }
};
w.once = fn => {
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
w.addEventListener("unhandledrejection", e => err("Unhandled promise rejection:", e.reason));
