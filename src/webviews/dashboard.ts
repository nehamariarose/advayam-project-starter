import * as vscode from 'vscode';
import { generateProject } from '../utils/projectGenerator';
import { ProjectInfo } from '../types/ProjectInfo';
import { createESP32Template } from '../templates/esp32';
import { createArduinoTemplate } from '../templates/arduino';
import { createPythonTemplate } from '../templates/python';
import { createReactTemplate } from '../templates/react';
import { exportConfiguration } from '../utils/exportConfig';
let lastCreatedProject:
    ProjectInfo | undefined;
    

function getCommonStyles(): string
{
    return `
    <style>

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            padding: 40px;
            font-family: "Segoe UI", sans-serif;
            background: #0f172a;
            color: #f8fafc;
        }

        .title {
            font-size: 32px;
            font-weight: 700;

            background:
                linear-gradient(
                    90deg,
                    #38bdf8,
                    #2563eb
                );

            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .subtitle {
            color: #cbd5e1;
        }

        button {

            border: none;

            border-radius: 10px;

            padding: 12px 20px;

            cursor: pointer;

            font-weight: 600;

            transition: 0.2s;
        }

        button:hover {
            transform: translateY(-2px);
        }

    </style>
    `;
}

function getTemplatesHtml(): string
{
return ` <!DOCTYPE html> <html>


<head>

    ${getCommonStyles()}
    <div style="
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:40px;
">

    <div>
        <div class="title">ADVAYAM</div>
        <div class="subtitle">
            Project Starter Extension
        </div>
    </div>

    <div style="
        color:#94a3b8;
        font-size:14px;
    ">
        Version 1.0
    </div>

</div>


    <style>

        * {
            box-sizing: border-box;
        }

        body {

            margin: 0;
            padding: 40px;

            font-family: "Segoe UI", sans-serif;

            background: #0f172a;
            color: #f8fafc;
        }

        .container {

            max-width: 800px;
            margin: auto;

            background: #1e293b;

            border: 1px solid #334155;

            border-radius: 20px;

            padding: 32px;
        }

        .title {

            font-size: 32px;
            font-weight: 700;

            margin-bottom: 10px;

            background:
                linear-gradient(
                    90deg,
                    #38bdf8,
                    #2563eb
                );

            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .subtitle {

            color: #cbd5e1;

            margin-bottom: 30px;

            line-height: 1.5;
        }

        .template-card {

            background: #0f172a;

            border: 1px solid #334155;

            border-radius: 14px;

            padding: 24px;
        }

        label {

            display: block;

            margin-bottom: 10px;

            font-weight: 600;
        }

        select {

            width: 100%;

            padding: 12px;

            border-radius: 10px;

            border: 1px solid #334155;

            background: #1e293b;

            color: #f8fafc;

            font-size: 14px;
        }

        select:focus {

            outline: none;

            border-color: #38bdf8;

            box-shadow:
                0 0 12px
                rgba(
                    56,
                    189,
                    248,
                    0.25
                );
        }

        .info {

            margin-top: 18px;

            color: #cbd5e1;

            font-size: 14px;
        }

        .button-row {

            display: flex;

            justify-content: space-between;

            margin-top: 30px;
        }
            

        button {

            border: none;

            border-radius: 10px;

            padding: 12px 20px;

            font-size: 14px;

            font-weight: 600;

            cursor: pointer;

            transition:
                transform 0.2s ease,
                opacity 0.2s ease;
        }

        button:hover {

            transform: translateY(-2px);
        }

        #generateBtn {

            background:
                linear-gradient(
                    135deg,
                    #0ea5e9,
                    #2563eb
                );

            color: white;
        }

        #backBtn {

            background: #334155;

            color: white;
        }

    </style>

</head>

<body>

    <div class="container">

        <div class="title">
            📦 Templates
        </div>

        <div class="subtitle">
            Generate boilerplate files from
            available project templates.
            Future templates can be added
            without changing the interface.
        </div>

        <div class="template-card">

            <label>
                Select Template
            </label>

            <select id="template">

                <option>ESP32</option>
                <option>Arduino</option>
                <option>Python</option>
                <option>React</option>
                <option>Node.js</option>

            </select>

            <div class="info">
                The selected template will be
                generated into the currently
                opened workspace.
            </div>

        </div>

        <div class="button-row">

            <button id="backBtn">
                ← Back
            </button>

            <button id="generateBtn">
                ⚡ Generate Template
            </button>

        </div>

    </div>

    <script>

        const vscode = acquireVsCodeApi();

        document
            .getElementById('generateBtn')
            .addEventListener('click', () => {

                vscode.postMessage({

                    command:
                        'generateTemplate',

                    template:
                        document.getElementById(
                            'template'
                        ).value

                });

            });

        document
            .getElementById('backBtn')
            .addEventListener('click', () => {

                vscode.postMessage({
                    command: 'showDashboard'
                });

            });

    </script>

</body>

</html>
`;


}


function getDashboardHtml(): string
{
    return `
    <!DOCTYPE html>
    <html>

    <head>
    
    ${getCommonStyles()}
  

        <style>

            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                padding: 40px;
                font-family: "Segoe UI", sans-serif;
                background: #0f172a;
                color: #f8fafc;
            }

            .header {
                margin-bottom: 40px;
            }

            .title {
                font-size: 36px;
                font-weight: 700;
                margin-bottom: 10px;

                background:
                    linear-gradient(
                        90deg,
                        #38bdf8,
                        #2563eb
                    );

                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .subtitle {
                color: #cbd5e1;
                font-size: 16px;
            }

            .cards {
                display: flex;
                flex-wrap: wrap;
                gap: 24px;
                margin-top: 30px;
            }

            .card {

                width: 280px;

                background: #1e293b;

                border: 1px solid #334155;

                border-radius: 18px;

                padding: 24px;

                cursor: pointer;

                transition:
                    transform 0.25s ease,
                    box-shadow 0.25s ease,
                    border-color 0.25s ease;
            }

            .card:hover {

                transform: translateY(-6px);

                border-color: #38bdf8;

                box-shadow:
                    0 10px 30px
                    rgba(
                        56,
                        189,
                        248,
                        0.25
                    );
            }

            .icon {
                font-size: 32px;
                margin-bottom: 12px;
            }

            .card-title {
                font-size: 20px;
                font-weight: 600;
                margin-bottom: 10px;
            }

            .card-text {
                color: #cbd5e1;
                line-height: 1.5;
            }

        </style>

    </head>

    <body>

        <div class="header">

            <div class="title">
                ADVAYAM
            </div>

            <div class="subtitle">
                Project Starter Extension for rapid project creation,
                template generation and configuration management.
            </div>

        </div>

        <div class="cards">

            <div
                class="card"
                id="createProjectBtn">

                <div class="icon">🚀</div>

                <div class="card-title">
                    Create Project
                </div>

                <div class="card-text">
                    Create a new project using
                    project details, template
                    selection and folder location.
                </div>

            </div>

            <div
                class="card"
                id="templatesBtn">

                <div class="icon">📦</div>

                <div class="card-title">
                    Templates
                </div>

                <div class="card-text">
                    Generate boilerplate files
                    from available project
                    templates.
                </div>

            </div>

            <div
                class="card"
                id="exportBtn">

                <div class="icon">⚙️</div>

                <div class="card-title">
                    Export Configuration
                </div>

                <div class="card-text">
                    Export workspace metadata
                    into advayam-config.json.
                </div>

            </div>

        </div>

        <script>

            const vscode = acquireVsCodeApi();

            document
                .getElementById('createProjectBtn')
                .addEventListener('click', () => {

                    vscode.postMessage({
                        command: 'showCreateProject'
                    });

                });

            document
                .getElementById('templatesBtn')
                .addEventListener('click', () => {

                    vscode.postMessage({
                        command: 'showTemplates'
                    });

                });

            document
                .getElementById('exportBtn')
                .addEventListener('click', () => {

                    vscode.postMessage({
                        command: 'showExport'
                    });

                });

        </script>

    </body>

    </html>
    `;
    

}


function getCreateProjectHtml(): string
{
    return ` <!DOCTYPE html> <html>


    <head>
    
    ${getCommonStyles()}
    <div style="
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:40px;
">

    <div>
        <div class="title">ADVAYAM</div>
        <div class="subtitle">
            Project Starter Extension
        </div>
    </div>

    <div style="
        color:#94a3b8;
        font-size:14px;
    ">
        Version 1.0
    </div>

</div>

        <style>

            * {
                box-sizing: border-box;
            }

            body {

                margin: 0;
                padding: 40px;

                font-family: "Segoe UI", sans-serif;

                background: #0f172a;
                color: #f8fafc;
            }

            .container {

                max-width: 900px;
                margin: auto;

                background: #1e293b;

                border: 1px solid #334155;

                border-radius: 20px;

                padding: 32px;
            }

            .title {

                font-size: 32px;
                font-weight: 700;

                margin-bottom: 10px;

                background:
                    linear-gradient(
                        90deg,
                        #38bdf8,
                        #2563eb
                    );

                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .subtitle {

                color: #cbd5e1;
                margin-bottom: 30px;
            }

            .form-group {
                margin-bottom: 20px;
            }

            label {

                display: block;

                margin-bottom: 8px;

                font-weight: 600;
            }

            input,
            textarea,
            select {

                width: 100%;

                padding: 12px;

                border-radius: 10px;

                border: 1px solid #334155;

                background: #0f172a;

                color: #f8fafc;

                font-size: 14px;
            }

            input:focus,
            textarea:focus,
            select:focus {

                outline: none;

                border-color: #38bdf8;

                box-shadow:
                    0 0 12px
                    rgba(
                        56,
                        189,
                        248,
                        0.25
                    );
            }

            .folder-row {

                display: flex;
                gap: 10px;
            }

            .folder-row input {
                flex: 1;
            }

            .checkbox-row {

                display: flex;
                align-items: center;
                gap: 10px;
            }

            .checkbox-row input {

                width: auto;
            }

            .button-row {

                display: flex;
                justify-content: space-between;

                margin-top: 30px;
            }

            button {

                border: none;

                border-radius: 10px;

                padding: 12px 20px;

                font-size: 14px;

                font-weight: 600;

                cursor: pointer;

                transition:
                    transform 0.2s ease,
                    opacity 0.2s ease;
            }

            button:hover {

                transform: translateY(-2px);
            }

            #createBtn {

                background:
                    linear-gradient(
                        135deg,
                        #0ea5e9,
                        #2563eb
                    );

                color: white;
            }

            #backBtn,
            #selectFolderBtn {

                background: #334155;
                color: white;
            }

        </style>

    </head>

    <body>

        <div class="container">

            <div class="title">
                🚀 Create New Project
            </div>

            <div class="subtitle">
                Configure project details and generate
                your project instantly.
            </div>

            <div class="form-group">

                <label>Project Name</label>

                <input
                    id="projectName"
                    type="text"
                >

            </div>

            <div class="form-group">

                <label>Project Description</label>

                <textarea
                    id="description"
                    rows="4"
                ></textarea>

            </div>

            <div class="form-group">

                <label>Author</label>

                <input
                    id="author"
                    type="text"
                >

            </div>

            <div class="form-group">

                <label>Template</label>

                <select id="template">

                    <option>ESP32</option>
                    <option>Arduino</option>
                    <option>Python</option>
                    <option>React</option>
                    <option>Node.js</option>

                </select>

            </div>

            <div class="form-group">

                <label>Folder Location</label>

                <div class="folder-row">

                    <input
                        id="folderLocation"
                        type="text"
                        value="c:/Users/neham/Documents/AdvayamProjects"
                    >

                    <button id="selectFolderBtn">
                        Browse
                    </button>

                </div>

            </div>

            <div class="checkbox-row">

                <input
                    type="checkbox"
                    id="defaultLocation"
                >

                <label for="defaultLocation">
                    Set as default folder location
                </label>

            </div>

            <div class="button-row">

                <button id="backBtn">
                    ← Back
                </button>

                <button id="createBtn">
                    🚀 Create Project
                </button>

            </div>

        </div>

        <script>

            const vscode = acquireVsCodeApi();

            document
                .getElementById('selectFolderBtn')
                .addEventListener('click', () => {

                    vscode.postMessage({
                        command: 'selectFolder'
                    });

                });

            document
                .getElementById('backBtn')
                .addEventListener('click', () => {

                    vscode.postMessage({
                        command: 'showDashboard'
                    });

                });

            document
                .getElementById('createBtn')
                .addEventListener('click', () => {

                    vscode.postMessage({

                        command:
                            'createProjectFromForm',

                        projectName:
                            document.getElementById(
                                'projectName'
                            ).value,

                        description:
                            document.getElementById(
                                'description'
                            ).value,

                        author:
                            document.getElementById(
                                'author'
                            ).value,

                        projectType:
                            document.getElementById(
                                'template'
                            ).value,

                        folderLocation:
                            document.getElementById(
                                'folderLocation'
                            ).value

                    });

                });

            window.addEventListener(
                'message',
                event => {

                    const message = event.data;

                    if (
                        message.command ===
                        'folderSelected'
                    )
                    {
                        document.getElementById(
                            'folderLocation'
                        ).value = message.path;
                    }

                }
            );

        </script>

    </body>

    </html>
    `;


}

export function openDashboard()
{
    const panel = vscode.window.createWebviewPanel(
        'advayamDashboard',
        'Advayam Dashboard',
        vscode.ViewColumn.One,
        {
            enableScripts: true
        }
    );

    panel.webview.html = getDashboardHtml();

    panel.webview.onDidReceiveMessage(
    async (message) => {

        switch (message.command)
        {
            case 'showCreateProject':{

                panel.webview.html =
                    getCreateProjectHtml();

                break;
            }

            case 'showDashboard':{

                panel.webview.html =
                    getDashboardHtml();

                break;
            }

            case 'showTemplates':{

                panel.webview.html =
                    getTemplatesHtml();

                break;
            }

            case 'showExport':{

                const workspaceFolder =
                    vscode.workspace.workspaceFolders?.[0];

                if (!workspaceFolder)
                {
                    vscode.window.showErrorMessage(
                        'No workspace open.'
                    );

                    break;
                }

                if (!lastCreatedProject)
                {
                    vscode.window.showErrorMessage(
                        'No project information available.'
                    );

                    break;
                }

                exportConfiguration(
                    workspaceFolder.uri.fsPath,
                    lastCreatedProject
                );

                vscode.window.showInformationMessage(
                    'Configuration exported successfully.'
                );

                break;
            }

            case 'createProjectFromForm':{
                vscode.window.showInformationMessage(
                    'Create button clicked'
                );

                const project: ProjectInfo = {
                    projectName: message.projectName.trim(),
                    description: message.description.trim(),
                    author: message.author.trim(),
                    projectType: message.projectType
                };
                lastCreatedProject = project;
                console.log(project);
                vscode.window.showInformationMessage(
                    JSON.stringify(project)
                 );


                const projectPath =
                    generateProject(
                        project
                        ,message.folderLocation
               );
               vscode.window.showInformationMessage(
                    projectPath
                );

                const uri = vscode.Uri.file(projectPath);

                await vscode.commands.executeCommand(
                    'vscode.openFolder',
                    uri,
                    true
                );

                break;
            }

            case 'selectFolder':{

                const folders = await vscode.window.showOpenDialog({
                    canSelectFiles: false,
                    canSelectFolders: true,
                    canSelectMany: false,
                    openLabel: 'Select Folder'
                });

                if (
                    folders &&
                    folders.length > 0
                )
                {
                    panel.webview.postMessage({
                        command: 'folderSelected',
                        path: folders[0].fsPath
                    });
                }

                break;
            }

            case 'generateTemplate':{
                const workspaceFolder =
                    vscode.workspace.workspaceFolders?.[0];

                if (!workspaceFolder)
                {
                    vscode.window.showErrorMessage(
                        'Open a workspace first'
                    );

                    break;
                }
                const projectPath =
                    workspaceFolder.uri.fsPath;
                    switch (message.template)
                    {
                        case 'ESP32':
                            createESP32Template(
                                projectPath,
                                {
                                    projectName: 'ESP32Project',
                                    description: '',
                                    author: '',
                                    projectType: 'ESP32'
                                }
                            );
                            break;
                    

                        case 'Arduino':
                            createArduinoTemplate(
                                projectPath,
                                {
                                    projectName: 'ArduinoProject',
                                    description: '',
                                    author: '',
                                    projectType: 'Arduino'
                                }
                            );
                            break;

                        case 'Python':
                            createPythonTemplate(
                                projectPath,
                                {
                                    projectName: 'PythonProject',
                                    description: '',
                                    author: '',
                                    projectType: 'Python'
                                }
                            );
                            break;

                        case 'React':
                            createReactTemplate(
                                projectPath,
                                {
                                    projectName: 'ReactProject',
                                    description: '',
                                    author: '',
                                    projectType: 'React'
                                }
                            );
                            break;
                    }
                    vscode.window.showInformationMessage(
                        `${message.template} template generated`
                    );
                }
                    

            
                    }

                }
        
);
}