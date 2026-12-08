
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

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('my-jenkins-devops') {
                    script {
                        def scannerHome = tool 'SonarScanner'
                        bat "\"${scannerHome}\\bin\\sonar-scanner.bat\""
                    }
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t youtube-demo .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-credentials') {
                        bat 'docker tag youtube-demo karthik612001/youtube-demo:latest'
                        docker.image('karthik612001/youtube-demo').push('latest')
                    }
                }
            }
        }

        stage('Run Docker Container') {
            steps {
                bat 'docker stop youtube-container || exit /b 0'
                bat 'docker rm youtube-container || exit /b 0'
                bat 'docker run -d -p 8081:80 --name youtube-container youtube-demo'
            }
        }
    }
}
a
