import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, } from 'react-native';
import { styles } from "./src/components/appStyles";
export const Counter = () => {
  const [count, setCount] = useState(10);

  const increaseBy = (value: number) => {
    setCount(count + value);
  };

  return (
    <View style={styles.counterContainer}>
      <Text style={styles.counterText}>
        Contador: <Text style={styles.counterBold}>{count}</Text>
      </Text>

      <View style={styles.buttonRow}>
        <Pressable style={styles.button} onPress={() => increaseBy(1)}>
          <Text style={styles.buttonText}>+1</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => increaseBy(-1)}>
          <Text style={styles.buttonText}>-1</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default function App() {
  return (
    <View style={styles.container}>
    <Text style={styles.titulo}>¡Vamos a hacer una planta!</Text>
      <Counter />
    </View>
  );
}


