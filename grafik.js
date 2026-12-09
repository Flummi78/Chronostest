'use strict';

const graphScenes = {
  medieval:{sky:['#677b8e','#afbdbe','#e6ceaa'],floor:'#7f805f',fog:[.72,.74,.66],far:150},
  castle:{sky:['#3b3736','#65564a','#877261'],floor:'#827462',fog:[.41,.36,.33],far:58},
  hall: {sky:['#34313d','#58535b','#8b7864'], floor:'#6e6258', fog:[.39,.33,.31], far:76},
  cave: {sky:['#1b1420','#382821','#69503b'], floor:'#3b2b25', fog:[.22,.15,.13], far:41},
  stone: {sky:['#527eae','#9ec1ce','#f2d9a8'], floor:'#828261', fog:[.78,.80,.69], far:148},
  roman: {sky:['#537ca4','#9bbcc8','#ffe6be'], floor:'#939a67', fog:[.82,.81,.68], far:165},
  weimar: {sky:['#506e91','#a1b3c2','#f4cca0'], floor:'#8e8067', fog:[.77,.75,.70], far:137}
};

function sceneGraphics() {
  return discoveryInside ? (stone?graphScenes.cave:graphScenes.castle) : castleInside ? graphScenes.castle : medieval ? graphScenes.medieval : hall ? graphScenes.hall : cave ? graphScenes.cave : stone ? graphScenes.stone :
    roman ? graphScenes.roman : graphScenes.weimar;
}

const chronosVertexSource = `
attribute vec3 pos;
attribute vec4 col;
attribute vec3 normal;
attribute float material;
uniform vec4 camera;
uniform vec4 viewAngle;
uniform vec2 scale;
varying vec4 color;
varying vec3 worldPos;
varying vec3 surfaceNormal;
varying float surface;
varying float depth;
void main(){
  float dx=pos.x-camera.x, dz=pos.z-camera.y;
  float x=dx*camera.z-dz*camera.w;
  float z=dx*camera.w+dz*camera.z+viewAngle.x;
  float y=pos.y-viewAngle.y;
  float d=z*viewAngle.z-y*viewAngle.w, v=y*viewAngle.z+z*viewAngle.w;
  gl_Position=vec4(x*scale.x,v*scale.y+d*.02,d*1.001-.4,d);
  color=col;
  worldPos=pos;
  surfaceNormal=normal;
  surface=material;
  depth=d;
}`;

const chronosFragmentSource = `
precision mediump float;
varying vec4 color;
varying vec3 worldPos;
varying vec3 surfaceNormal;
varying float surface;
varying float depth;
uniform vec3 fog;
uniform float farPlane;
uniform float caveLight;
uniform float detail;
uniform float hallClock;
uniform float hallLight;
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
             mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
void main(){
  vec3 lightColor=color.rgb;
  if(color.a>.98){
    vec3 n=abs(surfaceNormal);
    vec2 uv=n.y>.58 ? worldPos.xz :
      (n.x>n.z ? vec2(worldPos.z,worldPos.y) : worldPos.xy);
    if(surface>5.5){
      float t=hallClock;
      vec2 stream=vec2(uv.x*1.14,uv.y*.83-t*.52);
      float bend=noise(stream*.82+vec2(-t*.21,t*.10));
      float vapor=noise(stream*1.44+vec2(bend*1.90,t*.071));
      float billow=noise(stream*.68+vec2(t*.15,-t*.10));
      float veil=smoothstep(.22,.96,vapor*.60+billow*.40);
      float rim=.22*(1.-smoothstep(.48,4.7,uv.y));
      float strength=surface<6.5?1.:.48;
      lightColor=lightColor*(.70+1.12*veil*strength)+
        vec3(.90,.86,.97)*(pow(veil,2.4)*.36*strength+rim*.30);
      gl_FragColor=vec4(mix(lightColor,fog,smoothstep(27.,76.,depth)*.62),1.);
      return;
    }
    float nearDetail=(1.-smoothstep(20.,51.,depth))*detail;
    if(surface>.5 && nearDetail>.025){
      float grain=noise(uv*8.)-.5;
      float mottling=noise(uv*1.7)-.5;
      float finish=grain*.21+mottling*.21;
      if(surface>.5 && surface<2.5){
        vec2 mortarUv=uv*mix(vec2(1.16,1.56),vec2(2.15,3.8),step(1.5,surface));
        mortarUv.x+=mod(floor(mortarUv.y),2.)*.5;
        vec2 cell=fract(mortarUv);
        float edge=min(min(cell.x,1.-cell.x),min(cell.y,1.-cell.y));
        float joint=1.-smoothstep(.013,.052,edge+grain*.035);
        float block=hash(floor(mortarUv))-.5;
        finish+=block*.18-joint*.25;
      } else if(surface>2.5 && surface<3.5){
        finish+=.07*sin(uv.x*33.+noise(uv*2.7)*3.)+.11*mottling;
      } else if(surface>3.5 && surface<4.5){
        finish+=.10*sin(uv.y*13.+noise(uv*1.2)*5.)+.17*mottling;
      } else if(surface>4.5){
        finish+=.17*(noise(uv*.52)-.5);
      }
      lightColor*=1.+finish*nearDetail;
    }
    if(hallLight>.5){
      float torch=1.-smoothstep(.6,8.5,length(vec3(abs(worldPos.x)-8.3,worldPos.y-1.6,abs(worldPos.z)-10.7)));
      float flicker=.88+.08*sin(hallClock*7.+worldPos.x)+.04*sin(hallClock*11.);
      lightColor*=mix(vec3(.82,.83,.94),vec3(1.34,1.14,.91),torch*flicker);
      lightColor+=torch*flicker*vec3(.075,.034,.010);
    } else if(caveLight>0.){
      float glow=1.-smoothstep(.25,10.,distance(worldPos,vec3(4.,.9,3.)));
      lightColor*=vec3(.69,.63,.64)+glow*caveLight*vec3(.72,.40,.16);
    } else {
      lightColor*=mix(vec3(.94,.97,1.04),vec3(1.08,1.04,.98),n.y);
    }
  }
  gl_FragColor=vec4(mix(lightColor,fog,smoothstep(farPlane*.28,farPlane,depth)*.90),color.a);
}`;

function paintSky() {
  const palette = sceneGraphics();
  const sky = g.createLinearGradient(0,0,0,H*.58);
  palette.sky.forEach((color,index)=>sky.addColorStop(index*.5,color));
  g.fillStyle=sky;
  g.fillRect(0,0,W,H);
  if(hall||cave||castleInside||discoveryInside) return;
  const sunX=W*(.72+Math.sin(-yaw)*.27), sunY=H*.16;
  const aura=g.createRadialGradient(sunX,sunY,2,sunX,sunY,Math.max(14,W*.26));
  aura.addColorStop(0,'#fff2c9b0');
  aura.addColorStop(.24,'#ffe0a648');
  aura.addColorStop(1,'#ffe0a600');
  g.fillStyle=aura;
  g.fillRect(0,0,W,H*.6);
  for (let bank=0;bank<2;bank++) {
    g.beginPath();
    g.moveTo(0,H*.49);
    for(let i=0;i<=28;i++) {
      const t=i*.23+yaw*(bank?.76:.51);
      const ridge=.39+bank*.035+Math.sin(t*1.13)*.026+Math.sin(t*2.66+bank)*.016;
      g.lineTo(W*i/28,H*ridge);
    }
    g.lineTo(W,H*.5);
    g.closePath();
    g.fillStyle=bank?'#8f9885':'#adb1ac';
    g.fill();
  }
  g.fillStyle=palette.floor;
  g.fillRect(0,H*.49,W,H);
}

function trackSide() {
  const x=-55.8,z=48;
  if (Math.hypot(x-px,z-pz)>45) return;
  surfaceMaterial=1;
  box(x,0,z,2.8,.12,22,'#68666a');
  surfaceMaterial=3;
  for(let offset=-10;offset<=10;offset+=.64) box(x,.13,z+offset,2.5,.075,.22,'#69503f');
  surfaceMaterial=0;
  for(const side of [-.78,.78]) box(x+side,.205,z,.085,.075,22,'#85858a');
  const bodyZ=z+1;
  box(x,.9,bodyZ,1.85,.29,5.7,'#313b3d');
  box(x,1.18,bodyZ-1.6,1.78,1.5,1.65,'#304d49');
  box(x,2.67,bodyZ-1.6,2.03,.15,1.88,'#303a3e');
  box(x,.85,bodyZ+2.55,2.12,.28,.18,'#8e3f31');
  roundTrainPart(x,1.78,bodyZ+.47,.62,3.55,false,'#374d4d');
  roundTrainPart(x,1.83,bodyZ+2.27,.53,.15,false,'#383532');
  box(x,2.22,bodyZ+1.6,.38,.63,.38,'#384444');
  box(x,2.82,bodyZ+1.6,.53,.13,.48,'#323a3b');
  for(const side of [-1,1]) {
    box(x+side*.9,2.02,bodyZ-1.55,.075,.48,.54,'#729092');
    for(const axle of [-1.57,-.29,1.05]) {
      roundTrainPart(x+side*.82,.64,bodyZ+axle,.43,.15,true,'#503a38');
      roundTrainPart(x+side*.92,.64,bodyZ+axle,.21,.045,true,'#986c55');
    }
    box(x+side*.95,.59,bodyZ-.27,.062,.105,2.8,'#928887');
  }
}
function roundTrainPart(x,y,z,r,length,alongX,color) {
  const steps=12;
  const ring=(angle,d)=>alongX ? [x+d,y+r*Math.cos(angle),z+r*Math.sin(angle)] :
    [x+r*Math.cos(angle),y+r*Math.sin(angle),z+d];
  const front=alongX?[x+length/2,y,z]:[x,y,z+length/2];
  for(let i=0;i<steps;i++){
    const a=2*Math.PI*i/steps,b=2*Math.PI*(i+1)/steps;
    const c=ring(a,length/2),d=ring(b,length/2);
    poly([ring(a,-length/2),c,d,ring(b,-length/2)],shade(color,.76+.24*(1+Math.cos(a+.5))*.5));
    poly([front,c,d],shade(color,.9+(.06*(i%2))));
  }
}
