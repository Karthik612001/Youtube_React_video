pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build React App') {
            steps {
                bat 'npm install'
                bat 'npm run build'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t youtube-demo .'
            }
        }

        stage('Run Docker Container') {
            steps {
                bat 'docker stop youtube-container || exit /b 0'
                bat 'docker rm youtube-container || exit /b 0'
                bat 'docker run -d -p 8080:8080 --name youtube-container youtube-demo'
            }
        }
    }
}
