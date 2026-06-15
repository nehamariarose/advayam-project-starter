import { ProjectInfo } from '../types/ProjectInfo';
import * as fs from 'fs';
import * as path from 'path';

export function createESP32Template(projectPath: string,
    project: ProjectInfo)
{
    fs.mkdirSync(
        path.join(projectPath, 'src'),
        { recursive: true }
    );

    fs.mkdirSync(
        path.join(projectPath, 'include'),
        { recursive: true }
    );

    fs.mkdirSync(
        path.join(projectPath, 'lib'),
        { recursive: true }
    );

    const mainCpp = `#include <Arduino.h>

void setup()
{
    Serial.begin(115200);
}

void loop()
{

}
`;

    fs.writeFileSync(
        path.join(projectPath, 'src', 'main.cpp'),
        mainCpp
    );

    const platformioIni = `[env:esp32dev]
platform = espressif32
board = esp32dev
framework = arduino
`;

    fs.writeFileSync(
        path.join(projectPath, 'platformio.ini'),
        platformioIni
    );

    const gitignore = `.pio/
.vscode/
`;

    fs.writeFileSync(
        path.join(projectPath, '.gitignore'),
        gitignore
    );
}