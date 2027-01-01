// pipeline{
//     agent any
//     stages{
//         stage('build'){
//             steps{
//                 sh 'docker build -t int378-app:$BUILD_NUMBER .'
//             }
//         }
//         stage('test'){
//             steps{
//                 sh 'docker run --rm int378-app:$BUILD_NUMBER node test.js'
//             }
//         }
//         stage('deploy'){
//             steps{
//                 sh 'docker rm -f web || true'
//                 sh 'docker run -d --name web -p 80:3000 int378-app:$BUILD_NUMBER'
//             }
//         }
//     }
//     post{
//         success{
//             echo "Deployed"
//         }
//         failure{
//             echo "Not Deployed"
//         }
//     }
    
// }

// pipeline{
//     agent any
//     stages{
//         stage("Code Scan"){
//             steps{
//                 sh "docker run --rm -v "$WORKSPACE:/src:ro" -w /src semgrep/semgrep semgrep scan --config auto> code-report.txt"
//             }
//         }
//         stage("Build"){
//             steps{
//                 sh "docker build -t int378-app:$BUILD_NUMBER ."
//             }
//         }
//         stage("Test"){
//             steps{
//                 sh "docker run --rm int378-app:$BUILD_NUMBER node test.js"
//             }
//         }
//         stage("Image Scan"){
//             steps{
//                 sh "trivy image int378-app:$BUILD_NUMBER > image-report.txt"
//                 sh "trivy image --severity CRITICAL --exit-code 1 int378-app:$BUILD_NUMBER"
//             }
//         }
//         stage("Deploy"){
//             environment{
//                 API_KEY= credentials("api-key")
//             }
//             steps{
//                 sh "docker rm -f web || true"
//                 sh "docker run -d --name web -p 80:3000 -e API_KEY int378-app:$BUILD_NUMBER"
//             }
//         }
//     }
    
//     post{
//         always{
//             archiveArtifacts "*-report.txt"
//         }
//     }
// }



pipeline {
    agent any

    stages {
        stage("Code Scan") {
            steps {
                sh 'docker run --rm -v "$WORKSPACE:/src:ro" -w /src semgrep/semgrep semgrep scan --config auto > code-report.txt'
            }
        }

        stage("Build") {
            steps {
                sh 'docker build -t int378-app:$BUILD_NUMBER .'
            }
        }

        stage("Test") {
            steps {
                sh 'docker run --rm int378-app:$BUILD_NUMBER node test.js'
            }
        }

        stage("Image Scan") {
            steps {
                sh 'trivy image int378-app:$BUILD_NUMBER > image-report.txt'
                sh 'trivy image --severity CRITICAL --exit-code 1 int378-app:$BUILD_NUMBER'
            }
        }

        stage("Deploy") {
            environment {
                API_KEY = credentials("api-key")
            }

            steps {
                sh 'docker rm -f web || true'
                sh 'docker run -d --name web -p 80:3000 -e API_KEY int378-app:$BUILD_NUMBER'
            }
        }
    }

    post {
        always {
            archiveArtifacts "*-report.txt"
        }
        success {
            echo "Deployment Successful"
        }
        failure {
            echo "Deployment Failed"
        }
    }
}