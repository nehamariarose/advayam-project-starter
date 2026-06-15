import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

import { ProjectInfo } from '../types/ProjectInfo';

import { createESP32Template } from '../templates/esp32';
import { createArduinoTemplate } from '../templates/arduino';
import { createPythonTemplate } from '../templates/python';
import { createReactTemplate } from '../templates/react';

export function generateProject(
    project: ProjectInfo, baseFolder: string
): string  
{   
    const projectPath = path.join(
    baseFolder ?? path.join(os.homedir(), 'AdvayamProjects'),
    project.projectName
);
    

    fs.mkdirSync(projectPath, {
        recursive: true
    });

    const readmeContent = `# ${project.projectName}

    Description: ${project.description}

    Author: ${project.author}

    Project Type: ${project.projectType}
    `;

    switch (project.projectType)
    {
        case 'ESP32':
            createESP32Template(projectPath, project);
            break;

        case 'Arduino':
            createArduinoTemplate(projectPath, project);
            break;

        case 'Python':
            createPythonTemplate(projectPath, project);
            break;

        case 'React':
            createReactTemplate(projectPath, project);
            break;

        case 'Node.js':
            //createNodeTemplate(projectPath,project);
            break;
    }

    fs.writeFileSync(
        path.join(projectPath, 'README.md'),
        readmeContent
    );

    return projectPath;
}