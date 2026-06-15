import * as fs from 'fs';
import * as path from 'path';

import { ProjectInfo }
from '../types/ProjectInfo';

export function exportConfiguration(
    workspacePath: string,
    project: ProjectInfo
): void
{
    const config = {

        projectName:
            project.projectName,

        description:
            project.description,

        author:
            project.author,

        projectType:
            project.projectType,

        folderLocation:
            project.folderLocation,

        exportedAt:
            new Date().toISOString(),

        generator:
            'Advayam'
    };

    fs.writeFileSync(
        path.join(
            workspacePath,
            'advayam-config.json'
        ),
        JSON.stringify(
            config,
            null,
            4
        )
    );
}