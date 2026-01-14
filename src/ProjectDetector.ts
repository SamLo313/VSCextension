import * as vscode from "vscode";
import * as fs from "fs";
import * as path from "path";

export type ProjectType = "next" | "laravel" | "unknown";

export function detectProjectType(): ProjectType {
  const folder = vscode.workspace.workspaceFolders?.[0];
  if (!folder) return "unknown";

  const root = folder.uri.fsPath;

  if (fs.existsSync(path.join(root, "artisan"))) {
    return "laravel";
  }

  if (
    fs.existsSync(path.join(root, "next.config.js")) ||
    fs.existsSync(path.join(root, "next.config.mjs"))
  ) {
    return "next";
  }

  return "unknown";
}
