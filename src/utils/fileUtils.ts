import * as fs from 'fs';

export function createFolder(folderPath: string)
{
    fs.mkdirSync(
        folderPath,
        { recursive: true }
    );
}

export function writeFile(
    filePath: string,
    content: string
)
{
    fs.writeFileSync(
        filePath,
        content
    );

    console.log(
        `Created: ${filePath}`
    );
}