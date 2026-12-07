FROM nginx:1.28-alpine

COPY index.html cal.html prompt-calculator.html timestamp.html base64.html json-yaml.html snake.html tetris.html space-impact.html tictactoe.html styles.css script.js prompt-calculator.js timestamp.js base64.js json-yaml.js snake.js tetris.js space-impact.js tictactoe.js currency.html currency.js /usr/share/nginx/html/

EXPOSE 80
