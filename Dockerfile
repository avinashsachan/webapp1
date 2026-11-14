FROM nginx:1.27-alpine

COPY index.html cal.html prompt-calculator.html timestamp.html base64.html json-yaml.html snake.html tetris.html styles.css script.js prompt-calculator.js timestamp.js base64.js json-yaml.js snake.js tetris.js /usr/share/nginx/html/

EXPOSE 80
