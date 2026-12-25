precision mediump float;
uniform highp vec3 uEye;
uniform vec3 uMetal, uAccent;
uniform sampler2D uEnvironment;
uniform float uRoughness, uBrightness, uNeon;
uniform highp float uGlowPhase;
varying highp vec3 vPosition, vNormal, vLocal, vLight;

vec3 studio(vec3 ray) {
  vec2 uv = vec2(atan(ray.y,ray.x)*.159155+.5, .5-asin(clamp(ray.z,-1.,1.))*.31831);
  vec4 hdr = texture2D(uEnvironment,uv,2.+uRoughness*5.);
  vec3 radiance = hdr.rgb*hdr.a*2.3;
  return radiance/(1.+1.2*radiance);
}

float strip(float distance, float width) {
  float d = distance / width;
  return 1./(1.+d*d);
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uEye-vPosition);
  vec3 ray = reflect(-v,n);
  float nv = max(0.,dot(n,v));
  float rough = uRoughness;
  float side = 1.-max(n.z,0.);
  vec2 gap = max(vec2(0.),.475-abs(vLocal.xy));
  float edge = min(gap.x,gap.y);
  vec2 shade = vLight.xy/(1.+gap*15.);
  float visibility = (1.-.81*shade.x)*(1.-.81*shade.y)/(1.+vLocal.z*2.4);
  float spread = .012+rough*rough*.36;
  float sweep = ray.x+.38*ray.y-.24*sin(uGlowPhase);
  float key = strip(sweep+.22,spread*1.5);
  float rim = strip(sweep-.35,spread);
  float fill = strip(ray.y-.57+.22*ray.x,spread*2.4);
  vec3 illumination = vec3(.022,.029,.043)+studio(ray);
  illumination += (vec3(1.,.84,.62)*key*2.1+vec3(.56,.8,1.)*rim*1.8
                  +uAccent*fill*.56)*(.85-.68*rough);
  vec3 metal = uMetal*mix(.47,.112,uNeon);
  float grazing = 1.-nv;
  vec3 fresnel = mix(metal,vec3(1.),grazing*grazing*grazing*grazing*grazing);
  vec3 color = illumination*fresnel*visibility;
  // A recessed band below the machined lip illuminates the adjacent wall.
  float band = strip(vLocal.z-.115,.021)*side;
  float halo = strip(edge,.049)*strip(vLocal.z,.23);
  float power = .055+vLight.z*vLight.z;
  color += uAccent*(band*2.9+halo*.19+side*.065)*power*mix(.42,2.1,uNeon);
  color += vec3(.78,.91,1.)*band*power*(.09+.7*uNeon);
  color += uAccent*strip(edge,.014)*(.04+.62*uNeon)*power;
  color *= uBrightness;
  color = (color*(2.51*color+.03))/(color*(2.43*color+.59)+.14);
  gl_FragColor = vec4(sqrt(clamp(color,0.,1.)),1.);
}
