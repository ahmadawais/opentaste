#!/usr/bin/env node
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.ts
import { spawn } from "child_process";
import { Command, Option } from "commander";

// src/utils/package.ts
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { findUpSync } from "find-up";
function getPackageJson() {
  const importMetaUrl = import.meta.url;
  const __filename2 = fileURLToPath(importMetaUrl);
  const __dirname2 = dirname(__filename2);
  const packageJsonPath = findUpSync("package.json", { cwd: __dirname2 });
  if (!packageJsonPath) {
    throw new Error("Could not find package.json");
  }
  const pkg = JSON.parse(readFileSync(packageJsonPath, "utf8"));
  return pkg;
}
__name(getPackageJson, "getPackageJson");

// src/index.ts
var packageJson = getPackageJson();
var program = new Command();
program.name("opentaste").description("Manage taste learning packages by CommandCode").version(packageJson.version, "-v, --version", "output the version number").allowUnknownOption().helpOption("-h, --help", "display help for command");
program.command("push [package]").description(
  "Push packages from project to remote or global storage (prompts on conflicts)"
).option("-g, --global", "Push to global storage").option("--remote", "Push to remote").option("--all", "Push all packages").option(
  "--overwrite",
  "Overwrite target without prompting (default: interactive merge)"
).addOption(new Option("--local", "Use local server").hideHelp()).allowUnknownOption().action(() => {
});
program.command("pull [package]").description(
  "Pull packages from storage to project (prompts on conflicts)"
).option("-g, --global", "Pull from global").option("--remote", "Pull from remote").option("--all", "Pull all packages").option(
  "--overwrite",
  "Overwrite local without prompting (default: interactive merge)"
).addOption(new Option("--local", "Use local server").hideHelp()).allowUnknownOption().action(() => {
});
program.command("list").description("List available packages").option("-g, --global", "List global packages").option("--remote", "List remote packages").addOption(new Option("--local", "Use local server").hideHelp()).allowUnknownOption().action(() => {
});
program.command("delete <package>").description("Delete a package").option("-g, --global", "Delete from global").allowUnknownOption().action(() => {
});
program.command("lint [package]").description("Validate taste file format and structure").option("-g, --global", "Lint global packages").option("--all", "Lint all packages").allowUnknownOption().action(() => {
});
program.command("open <package>").description("Open a package in your editor").option("-g, --global", "Open from global").allowUnknownOption().action(() => {
});
program.command("update").description("Update opentaste CLI to the latest version").action(async () => {
  console.log("Updating opentaste CLI...");
  const { execSync } = await import("child_process");
  try {
    execSync("npm i -g opentaste@latest", { stdio: "inherit" });
    console.log("\n\u2705 OpenTaste CLI updated successfully!");
    console.log('Run "opentaste -v" to see the new version.');
  } catch (error) {
    console.error("\n\u274C Failed to update opentaste CLI");
    console.error("Please try manually: npm i -g opentaste@latest");
    process.exit(1);
  }
});
var isVersion = process.argv.includes("--version") || process.argv.includes("-v");
var isHelp = process.argv.includes("--help") || process.argv.includes("-h") || process.argv.length === 2;
var isUpdate = process.argv[2] === "update";
if (isVersion || isHelp || isUpdate) {
  program.parse(process.argv);
} else {
  const args = process.argv.slice(2);
  const child = spawn("npx", ["command-code", "taste", ...args], {
    stdio: "inherit",
    env: process.env
  });
  child.on("error", (error) => {
    console.error("Error: Failed to execute command-code");
    console.error(error.message);
    process.exit(1);
  });
  child.on("exit", (code) => {
    process.exit(code ?? 0);
  });
}
