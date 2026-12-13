"use strict";
const $ = id => document.getElementById(id);
const starter = "for i in range(5):\n    print(i * 2)";
const code = $("code"), output = $("output");
let worker = null, timer = null, busy = false, count = 0;
code.value = starter;
function state(active, message) {
  busy = active;
  $("run").disabled = active;
  $("stop").disabled = !active;
  $("status").textContent = message;
}
function append(text) {
  if (count >= 20000) return;
  const remaining = 20000 - count;
  output.textContent += text.slice(0, remaining);
  count += text.length;
  if (count >= 20000) output.textContent += "\n[Output truncated]";
  output.scrollTop = output.scrollHeight;
}
function finish(message) { clearTimeout(timer); state(false, message); }
function stop(message) {
  if (worker) worker.terminate();
  worker = null;
  finish(message);
}
function makeWorker() {
  const w = new Worker("python-worker.js", {type:"module"});
  w.onmessage = ({data}) => {
    if (worker !== w || !busy) return;
    if (data.type === "output") append(data.text);
    if (data.type === "running") {
      clearTimeout(timer);
      timer = setTimeout(() => stop("Stopped: execution exceeded 10 seconds"), 10000);
      state(true,"Running…");
    }
    if (data.type === "done") finish("Finished");
    if (data.type === "error") { append(data.text); finish("Error"); }
  };
  w.onerror = event => { if (worker === w) { append(event.message || "Unable to start Python."); stop("Error"); } };
  return w;
}
$("run").onclick = () => {
  if (busy) return;
  output.textContent = ""; count = 0;
  state(true,"Preparing Python…");
  try {
    worker ||= makeWorker();
    timer = setTimeout(() => stop("Runtime loading timed out; retry Run"), 120000);
    worker.postMessage({code:code.value});
  } catch (error) { append(String(error)); stop("Error"); }
};
$("stop").onclick = () => stop("Stopped");
$("reset").onclick = () => { stop("Ready"); code.value = starter; output.textContent = ""; count = 0; };
code.addEventListener("keydown", e => {
  if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); code.setRangeText("    ",code.selectionStart,code.selectionEnd,"end"); }
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $("run").click(); }
});
