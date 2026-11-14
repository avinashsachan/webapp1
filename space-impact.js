(() => {
  'use strict';

  const canvas = document.getElementById('spaceCanvas');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const livesEl = document.getElementById('lives');
  const pauseBtn = document.getElementById('pauseBtn');
  const restartBtn = document.getElementById('restartBtn');

  // Game constants
  const CANVAS_WIDTH = canvas.width;
  const CANVAS_HEIGHT = canvas.height;
  const PLAYER_WIDTH = 40;
  const PLAYER_HEIGHT = 30;
  const BULLET_WIDTH = 10;
  const BULLET_HEIGHT = 4;
  const ENEMY_WIDTH = 35;
  const ENEMY_HEIGHT = 30;
  const STAR_COUNT = 80;

  // Game state
  let player = {
    x: 50,
    y: CANVAS_HEIGHT / 2 - PLAYER_HEIGHT / 2,
    speed: 5,
    shootCooldown: 0,
    maxShootCooldown: 15
  };

  let bullets = [];
  let enemies = [];
  let stars = [];
  let particles = [];
  let score = 0;
  let lives = 3;
  let gameOver = false;
  let paused = false;
  let animationId = null;
  let enemySpawnTimer = 0;
  let enemySpawnInterval = 120; // frames between enemy spawns
  let level = 1;
  let levelTimer = 0;

  // Initialize stars for background
  function initStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * CANVAS_WIDTH,
        y: Math.random() * CANVAS_HEIGHT,
        speed: 0.5 + Math.random() * 2,
        size: 1 + Math.random() * 2,
        brightness: 0.3 + Math.random() * 0.7
      });
    }
  }

  // Initialize game
  function initGame() {
    if (animationId !== null) cancelAnimationFrame(animationId);
    
    player = {
      x: 50,
      y: CANVAS_HEIGHT / 2 - PLAYER_HEIGHT / 2,
      speed: 5,
      shootCooldown: 0,
      maxShootCooldown: 15
    };
    
    bullets = [];
    enemies = [];
    particles = [];
    score = 0;
    lives = 3;
    gameOver = false;
    paused = false;
    enemySpawnTimer = 0;
    enemySpawnInterval = 120;
    level = 1;
    levelTimer = 0;
    
    scoreEl.textContent = '0';
    livesEl.textContent = '3';
    pauseBtn.textContent = 'Pause';
    pauseBtn.setAttribute('aria-pressed', 'false');
    
    initStars();
    animationId = requestAnimationFrame(gameLoop);
  }

  // Spawn enemy
  function spawnEnemy() {
    const types = ['basic', 'fast', 'tank', 'zigzag'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let enemy = {
      x: CANVAS_WIDTH + ENEMY_WIDTH,
      y: Math.random() * (CANVAS_HEIGHT - ENEMY_HEIGHT - 40) + 20,
      width: ENEMY_WIDTH,
      height: ENEMY_HEIGHT,
      type: type,
      health: 1,
      speed: 2 + Math.random() * 2,
      shootTimer: 0,
      shootInterval: 60 + Math.random() * 120,
      zigzagOffset: 0,
      zigzagDirection: 1
    };
    
    switch (type) {
      case 'fast':
        enemy.speed = 4 + Math.random() * 2;
        enemy.width = 30;
        enemy.height = 25;
        break;
      case 'tank':
        enemy.health = 3;
        enemy.speed = 1 + Math.random();
        enemy.width = 45;
        enemy.height = 35;
        break;
      case 'zigzag':
        enemy.speed = 2 + Math.random();
        enemy.zigzagSpeed = 0.05 + Math.random() * 0.05;
        break;
    }
    
    enemies.push(enemy);
  }

  // Create bullet
  function createBullet(x, y, isPlayer = true, angle = 0) {
    const speed = isPlayer ? 12 : -6;
    bullets.push({
      x: x,
      y: y,
      width: BULLET_WIDTH,
      height: BULLET_HEIGHT,
      speedX: speed * Math.cos(angle),
      speedY: speed * Math.sin(angle),
      isPlayer: isPlayer,
      color: isPlayer ? '#00ce5b' : '#e94560'
    });
  }

  // Create explosion particles
  function createExplosion(x, y, color = '#ffd93d', count = 15) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const speed = 2 + Math.random() * 4;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 30 + Math.random() * 20,
        maxLife: 30 + Math.random() * 20,
        size: 2 + Math.random() * 3,
        color: color
      });
    }
  }

  // Update player
  function updatePlayer(keys) {
    if (keys.ArrowUp && player.y > 0) {
      player.y -= player.speed;
    }
    if (keys.ArrowDown && player.y < CANVAS_HEIGHT - PLAYER_HEIGHT) {
      player.y += player.speed;
    }
    if (keys.ArrowLeft && player.x > 0) {
      player.x -= player.speed;
    }
    if (keys.ArrowRight && player.x < CANVAS_WIDTH / 2) {
      player.x += player.speed;
    }
    
    // Shooting
    if (keys.Space && player.shootCooldown <= 0) {
      createBullet(player.x + PLAYER_WIDTH, player.y + PLAYER_HEIGHT / 2);
      player.shootCooldown = player.maxShootCooldown;
    }
    
    if (player.shootCooldown > 0) {
      player.shootCooldown--;
    }
  }

  // Update bullets
  function updateBullets() {
    for (let i = bullets.length - 1; i >= 0; i--) {
      const bullet = bullets[i];
      bullet.x += bullet.speedX;
      bullet.y += bullet.speedY;
      
      // Remove off-screen bullets
      if (bullet.x < -bullet.width || bullet.x > CANVAS_WIDTH + bullet.width ||
          bullet.y < -bullet.height || bullet.y > CANVAS_HEIGHT + bullet.height) {
        bullets.splice(i, 1);
      }
    }
  }

  // Update enemies
  function updateEnemies() {
    // Spawn new enemies
    enemySpawnTimer++;
    if (enemySpawnTimer >= enemySpawnInterval) {
      spawnEnemy();
      enemySpawnTimer = 0;
      // Gradually increase spawn rate
      enemySpawnInterval = Math.max(40, enemySpawnInterval - 0.5);
    }
    
    // Level progression
    levelTimer++;
    if (levelTimer > 1800) { // 30 seconds per level at 60fps
      level++;
      levelTimer = 0;
      enemySpawnInterval = Math.max(40, 120 - level * 10);
    }
    
    for (let i = enemies.length - 1; i >= 0; i--) {
      const enemy = enemies[i];
      
      // Move enemy
      enemy.x -= enemy.speed;
      
      // Zigzag movement
      if (enemy.type === 'zigzag') {
        enemy.zigzagOffset += enemy.zigzagSpeed * enemy.zigzagDirection;
        enemy.y += Math.sin(enemy.zigzagOffset) * 3;
        if (enemy.y < 20 || enemy.y > CANVAS_HEIGHT - ENEMY_HEIGHT - 20) {
          enemy.zigzagDirection *= -1;
        }
      }
      
      // Enemy shooting (tank and zigzag types)
      if ((enemy.type === 'tank' || enemy.type === 'zigzag') && enemy.shootTimer <= 0) {
        const angle = Math.atan2(
          player.y + PLAYER_HEIGHT / 2 - (enemy.y + enemy.height / 2),
          player.x - (enemy.x + enemy.width)
        );
        createBullet(enemy.x, enemy.y + enemy.height / 2, false, angle);
        enemy.shootTimer = enemy.shootInterval;
      }
      
      if (enemy.shootTimer > 0) {
        enemy.shootTimer--;
      }
      
      // Remove off-screen enemies
      if (enemy.x < -enemy.width) {
        enemies.splice(i, 1);
      }
    }
  }

  // Check collisions
  function checkCollisions() {
    // Player bullets vs enemies
    for (let i = bullets.length - 1; i >= 0; i--) {
      const bullet = bullets[i];
      if (!bullet.isPlayer) continue;
      
      for (let j = enemies.length - 1; j >= 0; j--) {
        const enemy = enemies[j];
        
        if (bullet.x < enemy.x + enemy.width &&
            bullet.x + bullet.width > enemy.x &&
            bullet.y < enemy.y + enemy.height &&
            bullet.y + bullet.height > enemy.y) {
          
          // Hit!
          bullets.splice(i, 1);
          enemy.health--;
          
          createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#00ce5b', 8);
          
          if (enemy.health <= 0) {
            // Enemy destroyed
            const points = enemy.type === 'tank' ? 50 : enemy.type === 'fast' ? 30 : 20;
            score += points * level;
            scoreEl.textContent = score;
            
            createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#ffd93d', 20);
            enemies.splice(j, 1);
          }
          break;
        }
      }
    }
    
    // Enemy bullets vs player
    for (let i = bullets.length - 1; i >= 0; i--) {
      const bullet = bullets[i];
      if (bullet.isPlayer) continue;
      
      if (bullet.x < player.x + PLAYER_WIDTH &&
          bullet.x + bullet.width > player.x &&
          bullet.y < player.y + PLAYER_HEIGHT &&
          bullet.y + bullet.height > player.y) {
        
        bullets.splice(i, 1);
        playerHit();
        break;
      }
    }
    
    // Enemy vs player collision
    for (let i = enemies.length - 1; i >= 0; i--) {
      const enemy = enemies[i];
      
      if (enemy.x < player.x + PLAYER_WIDTH &&
          enemy.x + enemy.width > player.x &&
          enemy.y < player.y + PLAYER_HEIGHT &&
          enemy.y + enemy.height > player.y) {
        
        enemies.splice(i, 1);
        playerHit();
        createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#e94560', 25);
        break;
      }
    }
  }

  // Player hit
  function playerHit() {
    lives--;
    livesEl.textContent = lives;
    createExplosion(player.x + PLAYER_WIDTH / 2, player.y + PLAYER_HEIGHT / 2, '#e94560', 30);
    
    if (lives <= 0) {
      gameOver = true;
    } else {
      // Brief invincibility - reset player position
      player.x = 50;
      player.y = CANVAS_HEIGHT / 2 - PLAYER_HEIGHT / 2;
    }
  }

  // Update particles
  function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      p.vx *= 0.98;
      p.vy *= 0.98;
      
      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    }
  }

  // Update stars
  function updateStars() {
    for (const star of stars) {
      star.x -= star.speed;
      if (star.x < 0) {
        star.x = CANVAS_WIDTH;
        star.y = Math.random() * CANVAS_HEIGHT;
      }
    }
  }

  // Draw player ship
  function drawPlayer() {
    ctx.save();
    ctx.translate(player.x, player.y);
    
    // Ship body
    ctx.fillStyle = '#4a90d9';
    ctx.beginPath();
    ctx.moveTo(PLAYER_WIDTH, PLAYER_HEIGHT / 2);
    ctx.lineTo(0, 0);
    ctx.lineTo(0, PLAYER_HEIGHT);
    ctx.closePath();
    ctx.fill();
    
    // Ship detail
    ctx.fillStyle = '#6bb3f0';
    ctx.beginPath();
    ctx.moveTo(PLAYER_WIDTH - 5, PLAYER_HEIGHT / 2);
    ctx.lineTo(5, 5);
    ctx.lineTo(5, PLAYER_HEIGHT - 5);
    ctx.closePath();
    ctx.fill();
    
    // Cockpit
    ctx.fillStyle = '#87ceeb';
    ctx.beginPath();
    ctx.arc(PLAYER_WIDTH - 12, PLAYER_HEIGHT / 2, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Engine glow
    const glowIntensity = 0.5 + Math.sin(Date.now() / 100) * 0.3;
    ctx.fillStyle = `rgba(255, 150, 50, ${glowIntensity})`;
    ctx.beginPath();
    ctx.moveTo(0, PLAYER_HEIGHT / 2 - 8);
    ctx.lineTo(-10, PLAYER_HEIGHT / 2);
    ctx.lineTo(0, PLAYER_HEIGHT / 2 + 8);
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
  }

  // Draw enemy
  function drawEnemy(enemy) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    
    let color, detailColor;
    switch (enemy.type) {
      case 'fast':
        color = '#e94560';
        detailColor = '#ff6b6b';
        break;
      case 'tank':
        color = '#8b4513';
        detailColor = '#a0522d';
        break;
      case 'zigzag':
        color = '#9b59b6';
        detailColor = '#bb86fc';
        break;
      default:
        color = '#ff8c00';
        detailColor = '#ffa500';
    }
    
    // Health indicator for tank
    if (enemy.type === 'tank' && enemy.health < 3) {
      ctx.fillStyle = '#e94560';
      ctx.fillRect(-2, -10, (enemy.width + 4) * (enemy.health / 3), 4);
    }
    
    // Enemy ship body
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, enemy.height / 2);
    ctx.lineTo(enemy.width, 0);
    ctx.lineTo(enemy.width, enemy.height);
    ctx.closePath();
    ctx.fill();
    
    // Detail
    ctx.fillStyle = detailColor;
    ctx.beginPath();
    ctx.moveTo(5, enemy.height / 2);
    ctx.lineTo(enemy.width - 5, 5);
    ctx.lineTo(enemy.width - 5, enemy.height - 5);
    ctx.closePath();
    ctx.fill();
    
    // Cockpit
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(enemy.width - 10, enemy.height / 2, 5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  }

  // Draw bullet
  function drawBullet(bullet) {
    ctx.fillStyle = bullet.color;
    ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    
    // Glow effect
    ctx.fillStyle = bullet.color + '80';
    ctx.fillRect(bullet.x - 2, bullet.y - 1, bullet.width + 4, bullet.height + 2);
  }

  // Draw particles
  function drawParticles() {
    for (const p of particles) {
      const alpha = p.life / p.maxLife;
      // Simple hex to rgba conversion for common colors
      let r, g, b;
      if (p.color === '#ffd93d') { r = 255; g = 217; b = 61; }
      else if (p.color === '#00ce5b') { r = 0; g = 206; b = 91; }
      else if (p.color === '#e94560') { r = 233; g = 69; b = 96; }
      else { r = 255; g = 217; b = 61; }
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
  }

  // Draw stars
  function drawStars() {
    for (const star of stars) {
      const alpha = star.brightness;
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fillRect(star.x, star.y, star.size, star.size);
    }
  }

  // Draw UI overlays
  function drawUI() {
    // Level indicator
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '16px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(`Level: ${level}`, CANVAS_WIDTH - 20, 30);
    ctx.textAlign = 'left';
  }

  // Draw pause overlay
  function drawPauseOverlay() {
    ctx.fillStyle = 'rgba(13, 15, 20, 0.8)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    ctx.fillStyle = 'rgba(16, 19, 26, 0.95)';
    ctx.beginPath();
    ctx.roundRect(CANVAS_WIDTH / 2 - 150, CANVAS_HEIGHT / 2 - 60, 300, 120, 12);
    ctx.fill();
    
    ctx.fillStyle = '#f5f7fb';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Paused', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 5);
    
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '16px Arial';
    ctx.fillText('Press P or Resume to continue', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 25);
    ctx.fillText(`Score: ${score}  |  Lives: ${lives}  |  Level: ${level}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 50);
    ctx.textAlign = 'left';
  }

  // Draw game over overlay
  function drawGameOverOverlay() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    ctx.fillStyle = 'rgba(16, 19, 26, 0.95)';
    ctx.beginPath();
    ctx.roundRect(CANVAS_WIDTH / 2 - 180, CANVAS_HEIGHT / 2 - 80, 360, 160, 12);
    ctx.fill();
    
    ctx.fillStyle = '#e94560';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 20);
    
    ctx.fillStyle = '#f5f7fb';
    ctx.font = '24px Arial';
    ctx.fillText(`Final Score: ${score}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 20);
    ctx.fillText(`Level Reached: ${level}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 50);
    
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '16px Arial';
    ctx.fillText('Press Space, Enter, or Restart to play again', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 85);
    ctx.textAlign = 'left';
  }

  // Main draw function
  function draw() {
    // Clear canvas
    ctx.fillStyle = '#0a0f1a';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Draw stars
    drawStars();
    
    // Draw game objects
    drawPlayer();
    
    for (const enemy of enemies) {
      drawEnemy(enemy);
    }
    
    for (const bullet of bullets) {
      drawBullet(bullet);
    }
    
    drawParticles();
    drawUI();
    
    if (paused && !gameOver) {
      drawPauseOverlay();
    }
    
    if (gameOver) {
      drawGameOverOverlay();
    }
  }

  // Game loop
  function gameLoop() {
    if (!paused && !gameOver) {
      updateStars();
      updatePlayer(keys);
      updateBullets();
      updateEnemies();
      checkCollisions();
      updateParticles();
    }
    
    draw();
    
    if (!gameOver) {
      animationId = requestAnimationFrame(gameLoop);
    }
  }

  // Input handling
  const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    Space: false
  };

  function handleKeyDown(event) {
    if (event.key.toLowerCase() === 'p' && !event.repeat) {
      togglePause();
      return;
    }
    
    if (gameOver) {
      if (event.key === ' ' || event.key === 'Enter') {
        initGame();
      }
      return;
    }
    
    if (paused) return;
    
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowDown':
      case 'ArrowLeft':
      case 'ArrowRight':
      case ' ':
        keys[event.key] = true;
        event.preventDefault();
        break;
    }
  }

  function handleKeyUp(event) {
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowDown':
      case 'ArrowLeft':
      case 'ArrowRight':
      case ' ':
        keys[event.key] = false;
        break;
    }
  }

  function togglePause() {
    if (gameOver) return;
    paused = !paused;
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
  }

  // Event listeners
  restartBtn.addEventListener('click', initGame);
  pauseBtn.addEventListener('click', togglePause);
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);

  // Start game
  initGame();
})();