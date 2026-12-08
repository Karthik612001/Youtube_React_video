# Mini YouTube Demo

A small one-page React + Vite website for DevOps practice.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build with Docker

```bash
docker build -t youtube-demo .
docker run -d -p 8080:80 --name youtube-demo youtube-demo
```

Open http://localhost:8080

The page embeds a public YouTube live-music stream. Internet access is needed to load the video.

## DevOps practice aa

1. Push this folder to GitHub.
2. Configure Jenkins to build the repository.
3. Ensure the Jenkins agent has Node.js and Docker available.
4. Build and run the Docker image on an AWS EC2 instance for deployment.

The sample Jenkinsfile uses `sh`, so it is intended for a Linux Jenkins agent.
