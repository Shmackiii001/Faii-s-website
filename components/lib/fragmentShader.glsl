/*glsl*/
uniform float uTime;
uniform float uHover;
uniform sampler2D uTexture;
uniform vec2 uRes;

varying vec2 vUv;

float neonStar(vec2 point, float radius) {
  vec2 offset = point;
  float angle = atan(offset.y, offset.x);
  float distanceFromCenter = length(offset);
  float edge = radius * (0.62 + 0.38 * cos(5.0 * angle));
  float core = 1.0 - smoothstep(edge - 0.003, edge + 0.003, distanceFromCenter);
  float glow = exp(-abs(distanceFromCenter - edge) * 110.0);
  return core * 0.7 + glow * 0.65;
}

void main() {
  vec2 uv = vUv;

  // Correct for screen aspect ratio
 
  uv.x /= uRes.x / uRes.y;

  vec3 col = 0.5 + (0.5 * sin(uTime) * vec3(0.2, 0.3, 0.4));

  vec4 col2 = texture2D(uTexture, uv);

  float tiledX = fract(vUv.x * 5.0);
  float xWave = sin(tiledX * 6.28318 + uTime * 1.4) * 0.07;
  vec2 starPoint = vec2(tiledX - 0.5 - xWave, (vUv.y - 0.5) * 5.0);
  float breathingRadius = 0.34 + 0.12 * (0.5 + 0.5 * cos(uTime * 2.0));
  float star = neonStar(starPoint, breathingRadius);

  float colorIndex = mod(floor(vUv.x * 5.0), 3.0);
  vec3 neonColor = vec3(0.08, 0.9, 1.0);
  if (colorIndex > 0.5 && colorIndex < 1.5) {
    neonColor = vec3(1.0, 0.12, 0.78);
  } else if (colorIndex > 1.5) {
    neonColor = vec3(0.65, 0.2, 1.0);
  }
  vec3 neon = neonColor * star;

  col2.rgb += neon * (1.0 - uHover) * col2.a;

  gl_FragColor = col2;
}
