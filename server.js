const express = require('express');
const os = require('os');

const app = express();
const port = 8080;

app.get('/', (req, res) => {
    const hostname = os.hostname();
    
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Learning Docker and Kubernetes</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, sans-serif;
            height: 100vh;
            overflow: hidden;
        }
        
        .pink-section {
            background-color: rgb(255, 22, 117);
            height: 60vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 15%;
            overflow: hidden;
        }
        
        .pink-text {
            font-family: 'PS TT Commons Bold', 'Arial Black', sans-serif;
            font-weight: bold;
            color: white;
            font-size: clamp(1rem, 4.5vw, 10rem);
            text-align: center;
            line-height: 1.2;
            width: 100%;
            white-space: nowrap;
        }
        
        .black-section {
            background-color: black;
            height: 40vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 2vh 5%;
        }
        
        .black-text {
            font-family: 'PS TT Commons DemiBold', 'Arial', sans-serif;
            font-weight: 600;
            font-size: 2.67vw;
            text-align: center;
            margin-bottom: 4vh;
        }
        
        .white-text {
            color: white;
        }
        
        .orange-text {
            color: rgb(255, 123, 1);
        }
        
        .hostname-container {
            position: absolute;
            bottom: 2vh;
            color: white;
            text-align: center;
            display: flex;
            align-items: center;
            gap: 0.5em;
            font-size: 1.5vw;
        }
        
        .hostname-label {
            background-color: rgb(255, 123, 1);
            padding: 0.3em 0.6em;
            border-radius: 0.5em;
        }
        
        @media (max-width: 768px) {
            .pink-text {
                font-size: 5vw;
            }
            
            .black-text {
                font-size: 4vw;
            }
            
            .hostname-container {
                font-size: 2.5vw;
            }
        }
    </style>
</head>
<body>
    <div class="pink-section">
        <div class="pink-text">Learning Docker and Kubernetes</div>
    </div>
    <div class="black-section">
        <div class="black-text">
            <span class="white-text">on Pluralsight</span> 
            <span class="white-text">with</span> 
            <span class="orange-text"><a href="https://nigelpoulton.com" target="_blank">Nigel Poulton</a></span>
        </div>
        <div class="hostname-container">
            <div class="hostname-label">Served by container</div>
            <div class="hostname">${hostname}</div>
        </div>
    </div>
</body>
</html>
    `;
    
    res.send(html);
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Server starting on http://0.0.0.0:${port}`);
});