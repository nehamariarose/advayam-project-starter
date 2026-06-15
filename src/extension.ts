// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below

import { generateProject } from './utils/projectGenerator';
import { openDashboard } from './webviews/dashboard';
//import { createNodeTemplate } from './templates/node';
import { ProjectInfo } from './types/ProjectInfo';
import { createReactTemplate } from './templates/react';
import { createPythonTemplate } from './templates/python';
import { createArduinoTemplate } from './templates/arduino';
import { createESP32Template } from './templates/esp32';
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';   
import * as os from 'os';
import { AdvayamSidebarProvider } from './sidebar/AdvayamSidebarProvider';



// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed


async function collectProjectInfo(): Promise<ProjectInfo | undefined> {

    const projectName = await vscode.window.showInputBox({
        placeHolder: 'Enter Project Name',
        prompt: 'Project Name',
        validateInput: (value) => {

            if (!value.trim()) {
                return 'Project name cannot be empty';
            }

            if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
                return 'Use only letters, numbers, _ and -';
            }

            return null;
        }
    }); 

    if (!projectName) {
        return undefined;
    }

    const description = await vscode.window.showInputBox({
        placeHolder: 'Enter Project Description',
        prompt: 'Project Description'
    });

    if (!description) {
        return undefined;
    }

    const author = await vscode.window.showInputBox({
        placeHolder: 'Enter Author Name',
        prompt: 'Author Name'
    });

    if (!author) {
        return undefined;
    }

    const projectType = await vscode.window.showQuickPick(
        ['ESP32', 'Arduino', 'React', 'Node.js', 'Python'],
        {
            placeHolder: 'Select Project Type'
        }
    );

    if (!projectType) {
        return undefined;
    }

    return {
        projectName,
        description,
        author,
        projectType
    };
}



async function selectProjectLocation(): Promise<string | undefined>
{
    const folders = await vscode.window.showOpenDialog({
        canSelectFiles: false,
        canSelectFolders: true,
        canSelectMany: false,
        openLabel: 'Select Project Location'
    });

    if (!folders || folders.length === 0) {
        return undefined;
    }

    return folders[0].fsPath;
}



export function activate(context: vscode.ExtensionContext) {
    vscode.window.showInformationMessage(
        'Advayam Activated'
    );

    console.log('Advayam Extension Activated');

    const disposable = vscode.commands.registerCommand(
        'advayam.createProject',
        async () => {

            const project = await collectProjectInfo();
            const baseFolder = await selectProjectLocation();

            if (!baseFolder) {
                return;
            }

            if (!project) {
                return;
            }

            const projectPath = generateProject(
                project,
                baseFolder
            );

            const uri = vscode.Uri.file(projectPath);

            await vscode.commands.executeCommand(
                'vscode.openFolder',
                uri,
                true
            );

            vscode.window.showInformationMessage(
                `Project created at: ${projectPath}`
            );
        }
    );

    const dashboardCommand =
            vscode.commands.registerCommand(
                'advayam.openDashboard',
                () => {
                    openDashboard();
                }
            );
    context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
        'advayamSidebar',
        new AdvayamSidebarProvider()
    )

);
    context.subscriptions.push(disposable);
    context.subscriptions.push(dashboardCommand);
   

    if (!vscode.workspace.workspaceFolders)
    {
        openDashboard();
    }

}

// This method is called when your extension is deactivated
export function deactivate() {}
