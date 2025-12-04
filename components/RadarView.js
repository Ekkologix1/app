import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Line, Text as SvgText, G } from 'react-native-svg';

const RadarView = ({ data, currentAngle, currentDistance, width, height }) => {
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 20;
  const maxDistance = 200; // Distancia máxima en cm (2 metros)

  // Convertir ángulo de grados a radianes
  const toRadians = (degrees) => (degrees * Math.PI) / 180;

  // Convertir coordenadas polares a cartesianas
  const polarToCartesian = (angle, distance) => {
    const normalizedDistance = Math.min(distance, maxDistance) / maxDistance;
    const r = normalizedDistance * radius;
    const rad = toRadians(angle - 90); // -90 para que 0° esté arriba
    const x = centerX + r * Math.cos(rad);
    const y = centerY + r * Math.sin(rad);
    return { x, y };
  };

  // Dibujar líneas de cuadrícula (círculos concéntricos)
  const gridCircles = [];
  for (let i = 1; i <= 4; i++) {
    const r = (radius * i) / 4;
    gridCircles.push(
      <Circle
        key={`grid-${i}`}
        cx={centerX}
        cy={centerY}
        r={r}
        stroke="#333"
        strokeWidth="1"
        fill="none"
      />
    );
  }

  // Dibujar líneas de ángulo (cada 30 grados)
  const angleLines = [];
  for (let angle = 0; angle < 360; angle += 30) {
    const rad = toRadians(angle - 90);
    const x1 = centerX + radius * 0.9 * Math.cos(rad);
    const y1 = centerY + radius * 0.9 * Math.sin(rad);
    angleLines.push(
      <Line
        key={`angle-${angle}`}
        x1={centerX}
        y1={centerY}
        x2={x1}
        y2={y1}
        stroke="#333"
        strokeWidth="1"
      />
    );
  }

  // Dibujar línea del ángulo actual
  const currentPos = polarToCartesian(currentAngle, currentDistance);
  const currentLine = currentDistance > 0 ? (
    <Line
      x1={centerX}
      y1={centerY}
      x2={currentPos.x}
      y2={currentPos.y}
      stroke="#00ff00"
      strokeWidth="2"
      opacity={0.6}
    />
  ) : null;

  // Dibujar puntos detectados
  const points = data.map((point, index) => {
    const pos = polarToCartesian(point.angle, point.distance);
    const intensity = Math.min(point.distance / maxDistance, 1);
    const opacity = 0.3 + intensity * 0.7;
    
    return (
      <Circle
        key={`point-${index}`}
        cx={pos.x}
        cy={pos.y}
        r={3}
        fill="#00ff00"
        opacity={opacity}
      />
    );
  });

  // Punto actual
  const currentPoint = currentDistance > 0 ? (
    <Circle
      cx={currentPos.x}
      cy={currentPos.y}
      r={5}
      fill="#ff0000"
      opacity={0.9}
    />
  ) : null;

  // Etiquetas de distancia
  const distanceLabels = [];
  for (let i = 1; i <= 4; i++) {
    const distance = (maxDistance * i) / 4;
    distanceLabels.push(
      <SvgText
        key={`label-${i}`}
        x={centerX + 5}
        y={centerY - (radius * i) / 4 + 5}
        fill="#666"
        fontSize="10"
      >
        {distance}cm
      </SvgText>
    );
  }

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {/* Fondo del radar */}
        <Circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="#0a0a0a"
          stroke="#00ff00"
          strokeWidth="2"
        />
        
        {/* Cuadrícula */}
        <G opacity={0.3}>
          {gridCircles}
          {angleLines}
        </G>

        {/* Línea de ángulo actual */}
        {currentLine}

        {/* Puntos detectados */}
        {points}

        {/* Punto actual */}
        {currentPoint}

        {/* Etiquetas */}
        {distanceLabels}

        {/* Centro */}
        <Circle
          cx={centerX}
          cy={centerY}
          r={3}
          fill="#00ff00"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default RadarView;




