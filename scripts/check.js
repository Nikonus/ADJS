"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const ignoredDirectories = new Set([".git", "node_modules"]);
const files = [];

function collectJavaScriptFiles(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;

        const fullPath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            collectJavaScriptFiles(fullPath);
        } else if (entry.isFile() && entry.name.endsWith(".js")) {
            files.push(fullPath);
        }
    }
}

collectJavaScriptFiles(root);

let failed = false;

for (const file of files) {
    const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    if (result.status !== 0) {
        failed = true;
        process.stderr.write(`\nSyntax error in ${path.relative(root, file)}\n`);
        process.stderr.write(result.stderr || result.stdout);
    }
}

if (failed) {
    process.exitCode = 1;
} else {
    console.log(`Syntax check passed for ${files.length} JavaScript files.\n`);
}
