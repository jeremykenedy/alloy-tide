precision highp float;
attribute vec3 aPosition, aNormal;
attribute vec2 aCell;
uniform mat4 uVP;
uniform float uTime, uScale, uDepth, uGlowPhase;
varying vec3 vPosition, vNormal, vLocal;
varying vec3 vLight;

// The crest and its spatial derivative drive the pistons and their tilting caps.
void main() {
  vec2 q = aCell - vec2(3.1*sin(.31*uTime), 2.8*cos(.37*uTime));
  float r = length(q);
  vec3 phase = vec3(dot(aCell,vec2(.51,.28))+uTime,
                    dot(aCell,vec2(-.26,.64))-.79*uTime, .84*r-1.22*uTime);
  vec3 wave = sin(phase)*vec3(.38,.22,.27);
  vec3 slope = cos(phase)*vec3(.38,.22,.27);
  vec2 gradient = slope.x*vec2(.51,.28)+slope.y*vec2(-.26,.64)
                +slope.z*.84*q/max(r,.001);
  vec2 tilt = gradient*.30;
  float height = .34 + uDepth*(.94+wave.x+wave.y+wave.z);
  vec2 local = aPosition.xy*.95;
  float cap = height+dot(tilt,local)*uScale;
  float z = step(0.,aPosition.z)*(cap-(.5-aPosition.z)*uScale);
  vPosition = vec3((aCell+local)*uScale,z);
  vNormal = vec3(aNormal.xy-aNormal.z*tilt,aNormal.z);
  vLocal = vec3(local,(cap-z)/uScale);
  vec2 rise = gradient*sign(local)*uDepth/uScale;
  vLight.xy = smoothstep(vec2(-.04),vec2(.58),rise);
  vLight.z = .5+.5*sin(phase.z*.72+wave.x*2.+uGlowPhase);
  gl_Position = uVP*vec4(vPosition,1.);
}
