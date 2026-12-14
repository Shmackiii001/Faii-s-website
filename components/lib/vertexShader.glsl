/*glsl*/
uniform float uTime;
uniform float uHover;

varying vec2 vUv;

void main() {
  vUv = uv;

  vec3 displacedPosition = position;
  float distanceFromCenter = distance(uv, vec2(0.5));
  float centerPush = exp(-distanceFromCenter * 6.0) * 0.55;
  float pulse = 0.88 + 0.12 * sin(uTime * 3.0);
  displacedPosition.z += centerPush * pulse * uHover;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displacedPosition, 1.0);
}
