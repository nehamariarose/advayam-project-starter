import * as path from 'path';

import { ProjectInfo } from '../types/ProjectInfo';
import { createFolder, writeFile } from '../utils/fileUtils';

export function createReactTemplate(
    projectPath: string,
    project: ProjectInfo
)
{
    const indexJs = `const projectInfo = {
        name: "${project.projectName}",
        description: "${project.description}",
        author: "${project.author}"
    };

    console.log(projectInfo);
    `;

    writeFile(
        path.join(projectPath, 'index.js'),
        indexJs
    );


    const packageJson = {
        name: path.basename(projectPath),
        version: "1.0.0",
        description: project.description,
        author: project.author,
        main: "index.js",

        scripts: {
            start: "node index.js"
        }
    };
    writeFile(
        path.join(projectPath, 'package.json'),
        JSON.stringify(packageJson, null, 2)
    );
    const envFile = `PORT=3000
    `;

    writeFile(
        path.join(projectPath, '.env'),
        envFile
    );
    const gitignore = `node_modules/
    .env
    `;

    writeFile(
        path.join(projectPath, '.gitignore'),
        gitignore
    );
}