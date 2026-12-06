# Anantvir Kaur Sandhu — Assignment 14

RRC Polytech · Full Stack Web Development. This CRA portfolio builds on the actual Assignment 12/13 UI Garden library. The original components, stories and component tests are retained, and the portfolio imports Button, Card, Dropdown and Text from `src/library.ts`. The three course projects are grounded in the supplied source archives: UI Garden, build quality checks and Europe Gallery. The project illustrations are conceptual, not screenshots; project links open a live component demo or local project detail pages. The suggested developer setup should be personalized to reflect the student's own preferences.

## Run in Docker (submission)

Start Docker Desktop. Open this folder in VS Code (the folder containing `package.json` and `Dockerfile`). If a different container already uses port 5575, stop it first.

```sh
docker compose up --build -d
docker ps
docker exec Sandhu_Anantvir_coding_assignment14 pwd
```

Open http://localhost:5575 or http://127.0.0.1:5575. The required container name is `Sandhu_Anantvir_coding_assignment14`, the working directory is `/Sandhu_Anantvir_final_site`, and the host and container port is 5575. Docker Compose assigns the name; the Dockerfile sets the working directory and builds and serves the optimized CRA output using Nginx. Stop with `docker compose down`.

Alternatively, use direct Docker commands (do not run both methods):

```sh
docker build -t sandhu-anantvir-assignment14 .
docker run -d --name Sandhu_Anantvir_coding_assignment14 -p 127.0.0.1:5575:5575 sandhu-anantvir-assignment14
```

If npm ci reports a missing lockfile dependency inside Docker, regenerate lock metadata with the same Linux Node image, then retry the build. PowerShell:

```powershell
docker run --rm -v "${PWD}:/app" -w /app node:22-alpine npm install --package-lock-only --ignore-scripts --no-audit --no-fund
docker compose up --build -d
```

Do not run `npm audit fix --force` blindly. Review the audit results and keep the CRA assignment's compatibility constraints in mind.

## Development and quality checks

Use Node 22 and npm, Git and VS Code. If using an extracted ZIP instead of a Git clone, initialize Git before installing so Husky can register its hook.

```sh
git init -b main
npm ci
npm run check
npm run build
npm start
```

`npm start` uses port 3000 for development. `npm run check` runs Prettier, ESLint and Jest. `npm run build` runs the same checks via `prebuild`, then produces optimized assets in `build/`. Use `npm run test:ci` to run tests independently, and `npm run storybook` for component documentation on port 6006.

## Continuous integration and delivery

Local changes → Husky pre-commit check → Git push → GitHub Actions (install locked packages, format/lint/test, production build) → Docker image build → HTTP smoke test and working-directory check. The production image is built and tested in CI; no public hosting or automatic production deployment is claimed. Docker Compose runs the production image locally. Failed checks prevent the relevant build from succeeding; protected-branch settings are needed to enforce checks before merging.

## GitHub and submission

Create an empty GitHub repository named `Sandhu_Anantvir_coding_assignment14` under your own account. Confirm the GitHub username before setting origin. Run the checks, then:

```sh
git add .
git commit -m "Build Assignment 14 developer portfolio"
git branch -M main
git remote add origin https://github.com/asandhu-33/Sandhu_Anantvir_coding_assignment14.git
git push -u origin main
```

Check the Actions tab for a successful workflow. Review all projects, technology tags, resources and setup, check the filter and component demo, confirm links and responsive layout, and verify the Docker URL and name. Submit `Dockerfile`, `README.md` and the actual GitHub repository URL through LEARN. Do not report tests or CI as passing until verified on the target machine.

## Sources

- Assignment 12: `sandhu_anantvir_ui_garden.zip`
- Assignment 13: `Sandhu_Anantvir_coding_assignment13.zip`
- Europe Gallery: `A1_anantvir_sandhu.zip` (PHP array and original photographer attribution)

## Verification performed during preparation

Prettier, ESLint, the CRA application TypeScript check, all 21 Jest tests (10 suites), and the optimized CRA build passed using recovered Assignment 12 dependencies. Storybook stories are retained but excluded from the CRA TypeScript check because the inherited Storybook 10 package uses modern package exports while CRA is pinned to TypeScript 4.9. The standalone Storybook build has not been tested. The npm 10 offline lockfile metadata check made no changes; a fresh npm install, Docker build and GitHub Actions run still need verification on the target computer. If both students use the same computer, stop the other student's container before using port 5575.
