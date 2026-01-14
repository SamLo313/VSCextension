import * as vscode from "vscode";
import * as fs from "fs";
import * as path from "path";
import { detectProjectType } from "./ProjectDetector";
import { DevToolsView } from "./DevToolsView";

export function activate(context: vscode.ExtensionContext) {
  /* ---------- NEXT: CREATE COMPONENT ---------- */
  const createComponent = vscode.commands.registerCommand(
    "devtools.createComponent",
    async () => {
      if (detectProjectType() !== "next") {
        vscode.window.showErrorMessage("Not a Next.js project");
        return;
      }

      const name = await vscode.window.showInputBox({
        prompt: "Component name",
      });
      if (!name) return;

      const rootFolder = vscode.workspace.workspaceFolders![0].uri.fsPath;
      const componentsDir = path.join(rootFolder, "components");

      if (!fs.existsSync(componentsDir)) {
        fs.mkdirSync(componentsDir, { recursive: true });
      }

      const filePath = path.join(componentsDir, `${name}.tsx`);

      const content = `'use client';

type Props = {};

export default function ${name}({}: Props) {
  return <div>${name}</div>;
}
`;

      fs.writeFileSync(filePath, content);
      vscode.window.showInformationMessage(`Component ${name} created`);
    }
  );

  /* ---------- LARAVEL: MIGRATION ---------- */
  const createMigration = vscode.commands.registerCommand(
    "devtools.createMigration",
    async () => {
      if (detectProjectType() !== "laravel") {
        vscode.window.showErrorMessage("Not a Laravel project");
        return;
      }

      const name = await vscode.window.showInputBox({
        prompt: "Migration name (e.g. create_users_table)",
      });
      if (!name) return;

      const terminal = vscode.window.createTerminal("Laravel");
      terminal.show();
      terminal.sendText(`php artisan make:migration ${name}`);
    }
  );

  /* ---------- LARAVEL: SEEDER ---------- */
  const createSeeder = vscode.commands.registerCommand(
    "devtools.createSeeder",
    async () => {
      if (detectProjectType() !== "laravel") {
        vscode.window.showErrorMessage("Not a Laravel project");
        return;
      }

      const name = await vscode.window.showInputBox({
        prompt: "Seeder name (e.g. UserSeeder)",
      });
      if (!name) return;

      const terminal = vscode.window.createTerminal("Laravel");
      terminal.show();
      terminal.sendText(`php artisan make:seeder ${name}`);
    }
  );

  /* ---------- NEXT: RUN NPM DEV ---------- */
  const runDev = vscode.commands.registerCommand(
    "devtools.runDev",
    async () => {
      if (detectProjectType() !== "next") {
        vscode.window.showErrorMessage("Not a Next.js project");
        return;
      }

      const terminal = vscode.window.createTerminal("Dev Server");
      terminal.show();
      terminal.sendText("npm run dev");
    }
  );

  context.subscriptions.push(runDev);

  /* ---------- SIDEBAR REGISTRATION ---------- */
  vscode.window.registerTreeDataProvider(
    "devtools.actions",
    new DevToolsView()
  );

  context.subscriptions.push(createComponent, createMigration, createSeeder);
}

export function deactivate() {}
