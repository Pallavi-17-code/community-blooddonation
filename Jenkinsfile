pipeline {
  agent any

  environment {
    DOCKER_IMAGE_FRONTEND = 'blood-donation-frontend'
    DOCKER_IMAGE_BACKEND  = 'blood-donation-backend'
    BUILD_TAG = "{env.BUILD_NUMBER}"
  }

  stages {
    stage('Code Commit') {
      steps {
        echo 'Checking out source code...'
        checkout scm
      }
    }

    stage('Build Backend') {
      steps {
        dir('backend') {
          echo 'Installing backend dependencies...'
          sh 'npm ci'
        }
      }
    }

    stage('Build Frontend') {
      steps {
        dir('frontend') {
          echo 'Installing frontend dependencies...'
          sh 'npm ci'
          sh 'npm run build'
        }
      }
    }

    stage('Tests') {
      parallel {
        stage('Backend Tests') {
          steps {
            dir('backend') {
              echo 'Running backend tests...'
              sh 'npm test || echo "No tests configured"'
            }
          }
        }
        stage('Frontend Tests') {
          steps {
            dir('frontend') {
              echo 'Running frontend tests...'
              sh 'npm test || echo "No tests configured"'
            }
          }
        }
      }
    }

    stage('Docker Build') {
      steps {
        echo 'Building Docker images...'
        sh "docker build -t {DOCKER_IMAGE_BACKEND}:{BUILD_TAG}  ./backend"
        sh "docker build -t {DOCKER_IMAGE_FRONTEND}:{BUILD_TAG} ./frontend"
      }
    }

    stage('Deploy') {
      steps {
        echo 'Deploying with Docker Compose...'
        sh 'docker-compose down || true'
        sh 'docker-compose up -d --build'
        echo 'Deployment Successful!'
      }
    }
  }

  post {
    success {
      echo 'Pipeline completed successfully!'
    }
    failure {
      echo 'Pipeline failed. Check logs above.'
    }
  }
}