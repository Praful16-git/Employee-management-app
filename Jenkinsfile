
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Frontend Install') {
            steps {
                dir('frontend') {
                    sh 'npm ci'
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    sh 'npm run build'
                }
            }
        }

        stage('Backend Install') {
            steps {
                dir('backend') {
                    sh 'npm ci'
                }
            }
        }

        stage('Backend Validation') {
            steps {
                dir('backend') {
                    sh 'node --check src/server.js'
                    sh 'node --check src/db.js'
                    sh 'node --check src/routes/employees.js'
                }
            }
        }

        stage('Backend Integration Test') {
            steps {
                dir('backend') {
                    withEnv([
                        'DB_HOST=127.0.0.1',
                        'DB_PORT=5432',
                        'DB_NAME=employee_test',
                        'DB_USER=test_user',
                        'DB_PASSWORD=test_password'
                    ]) {
                        sh 'npm test'
                    }
                }
            }
        }

        stage('Archive Artifacts') {
            steps {
                archiveArtifacts artifacts: 'frontend/dist/**',
                                 fingerprint: true
            }
        }
    }

    post {
        success {
            echo 'CI Pipeline completed successfully!'
        }

        failure {
            echo 'CI Pipeline failed. Check the console output.'
        }
    }
}

