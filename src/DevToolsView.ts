import * as vscode from "vscode";
import { detectProjectType } from "./ProjectDetector";

export class DevToolsView implements vscode.TreeDataProvider<DevToolItem> {
  getTreeItem(element: DevToolItem): vscode.TreeItem {
    return element;
  }

  getChildren(): Thenable<DevToolItem[]> {
    const type = detectProjectType();

    if (type === "next") {
      return Promise.resolve([
        new DevToolItem("▶ Run npm dev", "devtools.runDev"),
        new DevToolItem("➕ Create Component", "devtools.createComponent"),
      ]);
    }

    if (type === "laravel") {
      return Promise.resolve([
        new DevToolItem("🗄 Create Migration", "devtools.createMigration"),
        new DevToolItem("🌱 Create Seeder", "devtools.createSeeder"),
      ]);
    }

    return Promise.resolve([]);
  }
}

class DevToolItem extends vscode.TreeItem {
  constructor(label: string, commandId: string) {
    super(label, vscode.TreeItemCollapsibleState.None);
    this.command = { command: commandId, title: label };
  }
}
