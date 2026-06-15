import {
      createFolder,
      writeFile
  } from '../utils/fileUtils';
import * as fs from 'fs';
import * as path from 'path';
import { ProjectInfo } from '../types/ProjectInfo';

export function createReactTemplate(projectPath: string,
    project: ProjectInfo)
{
    createFolder(
    path.join(projectPath, 'src')
);

fs.mkdirSync(
    path.join(projectPath, 'public'),
    { recursive: true }
);
const appJsx = `import './App.css';

function App() {
  return (
    <>
      <h1>${project.projectName}</h1>
      <p>${project.description}</p>
      <p>Created by ${project.author}</p>
    </>
  );
}

export default App;
`;

fs.writeFileSync(
    path.join(projectPath, 'src', 'App.jsx'),
    appJsx
);

const mainJsx = `import ReactDOM from 'react-dom/client';
import App from './App.jsx';

ReactDOM.createRoot(
  document.getElementById('root')
).render(
  <App />
);
`;

fs.writeFileSync(
    path.join(projectPath, 'src', 'main.jsx'),
    mainJsx
);
const packageJson = {
    name: path.basename(projectPath),
    version: "1.0.0",
    private: true,

    scripts: {
        dev: "vite",
        build: "vite build"
    },

    dependencies: {
        react: "^19.0.0",
        "react-dom": "^19.0.0"
    },

    devDependencies: {
        vite: "^7.0.0"
    }
};
fs.writeFileSync(
    path.join(projectPath, 'package.json'),
    JSON.stringify(packageJson, null, 2)
);

const indexHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${path.basename(projectPath)}</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>
`;

fs.writeFileSync(
    path.join(projectPath, 'index.html'),
    indexHtml
);



const appCss = `body {
  font-family: Arial, sans-serif;
}

h1 {
  color: blue;
}
`;

fs.writeFileSync(
    path.join(projectPath, 'src', 'App.css'),
    appCss
);



}