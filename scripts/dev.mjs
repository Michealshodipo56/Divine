import { spawn } from "node:child_process";
// Accept the portable preview launcher's host flags while using Next's CLI.
const passed = process.argv.slice(2);
const args = [];
for (let i = 0; i < passed.length; i++) {
  if (passed[i] === "--strictPort") continue;
  args.push(passed[i] === "--host" ? "--hostname" : passed[i]);
}
const child = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "dev",
    ...(args.length ? args : ["--hostname", "0.0.0.0"]),
  ],
  { stdio: "inherit" },
);
child.on("exit", (code) => process.exit(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => child.kill(signal));
