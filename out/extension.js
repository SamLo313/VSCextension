"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const ProjectDetector_1 = require("./ProjectDetector");
const DevToolsView_1 = require("./DevToolsView");
function activate(context) {
    /* ---------- NEXT: CREATE COMPONENT ---------- */
    const createComponent = vscode.commands.registerCommand("devtools.createComponent", async () => {
        if ((0, ProjectDetector_1.detectProjectType)() !== "next") {
            vscode.window.showErrorMessage("Not a Next.js project");
            return;
        }
        const name = await vscode.window.showInputBox({
            prompt: "Component name",
        });
        if (!name)
            return;
        const rootFolder = vscode.workspace.workspaceFolders[0].uri.fsPath;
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
    });
    /* ---------- LARAVEL: MIGRATION ---------- */
    const createMigration = vscode.commands.registerCommand("devtools.createMigration", async () => {
        if ((0, ProjectDetector_1.detectProjectType)() !== "laravel") {
            vscode.window.showErrorMessage("Not a Laravel project");
            return;
        }
        const name = await vscode.window.showInputBox({
            prompt: "Migration name (e.g. create_users_table)",
        });
        if (!name)
            return;
        const terminal = vscode.window.createTerminal("Laravel");
        terminal.show();
        terminal.sendText(`php artisan make:migration ${name}`);
    });
    /* ---------- LARAVEL: SEEDER ---------- */
    const createSeeder = vscode.commands.registerCommand("devtools.createSeeder", async () => {
        if ((0, ProjectDetector_1.detectProjectType)() !== "laravel") {
            vscode.window.showErrorMessage("Not a Laravel project");
            return;
        }
        const name = await vscode.window.showInputBox({
            prompt: "Seeder name (e.g. UserSeeder)",
        });
        if (!name)
            return;
        const terminal = vscode.window.createTerminal("Laravel");
        terminal.show();
        terminal.sendText(`php artisan make:seeder ${name}`);
    });
    /* ---------- NEXT: RUN NPM DEV ---------- */
    const runDev = vscode.commands.registerCommand("devtools.runDev", async () => {
        if ((0, ProjectDetector_1.detectProjectType)() !== "next") {
            vscode.window.showErrorMessage("Not a Next.js project");
            return;
        }
        const terminal = vscode.window.createTerminal("Dev Server");
        terminal.show();
        terminal.sendText("npm run dev");
    });
    context.subscriptions.push(runDev);
    /* ---------- SIDEBAR REGISTRATION ---------- */
    vscode.window.registerTreeDataProvider("devtools.actions", new DevToolsView_1.DevToolsView());
    context.subscriptions.push(createComponent, createMigration, createSeeder);
}
function deactivate() { }
