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

pipeline{
    agent any{
        stages{
            stage("Code Scan"){
                steps{
                    sh "docker run --rm -v $PWD:/src semgrep/semgrep semgrep scan --config auto> code-report.txt"
                }
            }
            stage("Build"){
                steps{
                    sh "docker build -t int378-app:$BUILD_NUMBER ."
                }
            }
            stage("Test"){
                steps{
                    sh "docker run --rm int378-app:$BUILD_NUMBER node test.js"
                }
            }
            stage("Image Scan"){
                steps{
                    sh "trivvy image int378-app:$BUILD_NUMBER> image-report.txt"
                    sh "trivvy image --severity CRITICAL exit-code 1 int378-app:$BUILD_NUMBER"
                }
            }
            stage("Deploy"){
                environment{
                    API_KEY= credentials("api_key")
                }
                steps{
                    sh "docker rm -f web || true"
                    sh "docker run -d --name web -p 80:3000 -e API_KEY int378-app:$BUILD_NUMBER"
                }
            }
        }
    }
    post{
        always{
            archiveArtifacts "*-report.txt"
        }
    }
}