import * as vscode from 'vscode';

export class AdvayamSidebarProvider
implements vscode.WebviewViewProvider
{
    public resolveWebviewView(
        webviewView: vscode.WebviewView
    ): void
    {
        webviewView.webview.options = {
            enableScripts: true
        };

        webviewView.webview.html = `
        <!DOCTYPE html>
        <html>

        <body style="
            font-family:Segoe UI;
            padding:15px;
        ">

            <h2>Advayam</h2>

            <button id="createBtn">
                Create Project
            </button>

            <br><br>

            <button id="dashboardBtn">
                Open Dashboard
            </button>

            <script>

                const vscode =
                    acquireVsCodeApi();

                document
                    .getElementById(
                        'createBtn'
                    )
                    .addEventListener(
                        'click',
                        () => {

                            vscode.postMessage({
                                command:
                                'createProject'
                            });

                        }
                    );

                document
                    .getElementById(
                        'dashboardBtn'
                    )
                    .addEventListener(
                        'click',
                        () => {

                            vscode.postMessage({
                                command:
                                'openDashboard'
                            });

                        }
                    );

            </script>

        </body>

        </html>
        `;

        webviewView.webview.onDidReceiveMessage(
            async message => {

                switch (message.command)
                {
                    case 'createProject':

                        await vscode.commands.executeCommand(
                            'advayam.createProject'
                        );

                        break;

                    case 'openDashboard':

                        await vscode.commands.executeCommand(
                            'advayam.openDashboard'
                        );

                        break;
                    
                }

            }
        );
    }
}