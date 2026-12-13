import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";
let runtime;
self.onmessage = async ({data}) => {
  let globals;
  try {
    runtime ||= await loadPyodide();
    self.postMessage({type:"running"});
    let sent = 0;
    const emit = line => {
      if (sent >= 21000) return;
      const text = String(line).slice(0,21000-sent) + "\n";
      sent += text.length;
      self.postMessage({type:"output",text});
    };
    runtime.setStdout({batched:emit});
    runtime.setStderr({batched:emit});
    runtime.setStdin({stdin:()=>undefined});
    globals = runtime.toPy({});
    const result = await runtime.runPythonAsync(data.code,{globals});
    if (result && typeof result.destroy === "function") result.destroy();
    self.postMessage({type:"done"});
  } catch(error) {
    self.postMessage({type:"error",text:String(error)});
  } finally { if (globals) globals.destroy(); }
};
