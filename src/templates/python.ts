import { ProjectInfo } from '../types/ProjectInfo';
import * as fs from 'fs';
import * as path from 'path';

export function createPythonTemplate(projectPath: string,
    project: ProjectInfo)
{
    const mainPy = `def main():
    print("Hello from Python project")

if __name__ == "__main__":
    main()
`;

    fs.writeFileSync(
        path.join(projectPath, 'main.py'),
        mainPy
    );

    fs.writeFileSync(
        path.join(projectPath, 'requirements.txt'),
        ''
    );
}