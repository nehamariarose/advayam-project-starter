import { ProjectInfo } from '../types/ProjectInfo';
import * as fs from 'fs';
import * as path from 'path';

export function createArduinoTemplate(projectPath: string,
    project: ProjectInfo)
{
    fs.mkdirSync(
        path.join(projectPath, 'src'),
        { recursive: true }
    );

    const sketch = `void setup()
{

}

void loop()
{

}
`;

    fs.writeFileSync(
        path.join(projectPath, 'src', 'main.ino'),
        sketch
    );
}