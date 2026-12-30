pipeline{
    agent any
    stages{
        stage('build'){
            steps{
                sh 'docker build -t int378-app:$BUILD_NUMBER .'
            }
        }
        stage('test'){
            steps{
                sh 'docker run --rm int378-app:$BUILD_NUMBER node test.js'
            }
        }
        stage('deploy'){
            steps{
                sh 'docker rm -f web || true'
                sh 'docker run -d --name web -p 80:3000 int378-app:$BUILD_NUMBER'
            }
        }
    }
    post{
        success{
            echo "Deployed"
        }
        failure{
            echo "Not Deployed"
        }
    }
    
}