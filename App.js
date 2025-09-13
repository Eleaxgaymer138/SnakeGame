import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Button, Dimensions, Text, TouchableOpacity } from 'react-native';

const GRID_SIZE = 20;
const CELL_SIZE = Math.floor(Dimensions.get('window').width / GRID_SIZE);

const COLORS = ['green', 'blue', 'purple', 'orange', 'pink', 'yellow'];

const randomPoint = (exclude) => {
  let x = Math.floor(Math.random() * GRID_SIZE);
  let y = Math.floor(Math.random() * GRID_SIZE);
  while (exclude.some(p => p.x === x && p.y === y)) {
    x = Math.floor(Math.random() * GRID_SIZE);
    y = Math.floor(Math.random() * GRID_SIZE);
  }
  return { x, y };
};

export default function App() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState(randomPoint([{ x: 10, y: 10 }]));
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(200);
  const [score, setScore] = useState(0);
  const [snakeColor, setSnakeColor] = useState('green');

  useEffect(() => {
    const interval = setInterval(() => {
      if (gameOver) return;

      const head = snake[0];
      const newHead = { x: head.x + direction.x, y: head.y + direction.y };

      // Colisión con paredes
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        return;
      }

      // Colisión con cuerpo
      for (let segment of snake) {
        if (segment.x === newHead.x && segment.y === newHead.y) {
          setGameOver(true);
          return;
        }
      }

      let newSnake = [newHead, ...snake];

      if (newHead.x === food.x && newHead.y === food.y) {
        // Comer manzana
        setFood(randomPoint(newSnake));
        setScore(prev => prev + 1);
        setSpeed(prev => Math.max(80, prev - 10));

        // Cambiar color
        const newColor = COLORS[Math.floor(Math.random() * COLORS.length)];
        setSnakeColor(newColor);
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    }, speed);

    return () => clearInterval(interval);
  }, [snake, direction, food, speed, gameOver]);

  const moveUp = () => direction.y === 0 && setDirection({ x: 0, y: -1 });
  const moveDown = () => direction.y === 0 && setDirection({ x: 0, y: 1 });
  const moveLeft = () => direction.x === 0 && setDirection({ x: -1, y: 0 });
  const moveRight = () => direction.x === 0 && setDirection({ x: 1, y: 0 });

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(randomPoint([{ x: 10, y: 10 }]));
    setDirection({ x: 1, y: 0 });
    setGameOver(false);
    setSpeed(200);
    setScore(0);
    setSnakeColor('green');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.score}>Puntos: {score}</Text>

      <View style={styles.gameBoard}>
        {snake.map((segment, idx) => (
          <View
            key={idx}
            style={{
              position: 'absolute',
              left: segment.x * CELL_SIZE,
              top: segment.y * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
              backgroundColor: snakeColor,
            }}
          />
        ))}
        <View
          style={{
            position: 'absolute',
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
            backgroundColor: 'red',
          }}
        />
      </View>

      {/* Controles tipo rombo */}
      <View style={styles.controlsContainer}>
        <View style={styles.row}>
          <View style={styles.empty} />
          <TouchableOpacity onPress={moveUp} style={styles.button}>
            <Text style={styles.buttonText}>⬆️</Text>
          </TouchableOpacity>
          <View style={styles.empty} />
        </View>
        <View style={styles.row}>
          <TouchableOpacity onPress={moveLeft} style={styles.button}>
            <Text style={styles.buttonText}>⬅️</Text>
          </TouchableOpacity>
          <View style={styles.empty} />
          <TouchableOpacity onPress={moveRight} style={styles.button}>
            <Text style={styles.buttonText}>➡️</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <View style={styles.empty} />
          <TouchableOpacity onPress={moveDown} style={styles.button}>
            <Text style={styles.buttonText}>⬇️</Text>
          </TouchableOpacity>
          <View style={styles.empty} />
        </View>
      </View>

      {gameOver && <Button title="Reiniciar" onPress={resetGame} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingTop: 40 },
  score: { textAlign: 'center', fontSize: 20, marginBottom: 10 },
  gameBoard: {
    width: GRID_SIZE * CELL_SIZE,
    height: GRID_SIZE * CELL_SIZE,
    backgroundColor: '#eee',
    alignSelf: 'center',
  },
  controlsContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  button: {
    width: 60,
    height: 60,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },
  buttonText: { fontSize: 30 },
  empty: { width: 60, height: 60 },
});
