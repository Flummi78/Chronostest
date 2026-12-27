'use strict';

const graphScenes = {
  egypt:{sky:['#207aaa','#7dccde','#ffe6bd'],sun:[1.1,1.02,.92],ridges:['#dfb989','#ca965b'],floor:'#e7ba77',fog:[.94,.83,.66],far:176},
  medieval:{sky:['#58768e','#9baeb7','#edcfaa'],sun:[1.07,1.00,.87],ridges:['#9da8a3','#748473'],floor:'#7f805f',fog:[.72,.74,.66],far:150},
  castle:{sky:['#373039','#66564d','#957a5d'],sun:[1.02,.91,.77],floor:'#827462',fog:[.41,.36,.33],far:58},
  hall: {sky:['#282532','#494452','#78685b'],sun:[.97,.91,.82], floor:'#6e6258', fog:[.39,.33,.31], far:76},
  cave: {sky:['#151421','#342826','#69503b'],sun:[1.00,.91,.79], floor:'#3b2b25', fog:[.22,.15,.13], far:41},
  summer:{sky:['#438ac7','#a2d8ec','#ffe8b1'],sun:[1.1,1.05,.92],ridges:['#a4bb8e','#839953'],floor:'#96aa53',fog:[.85,.86,.64],far:150},
  stone: {sky:['#456990','#a2c3d3','#e9e3ca'],sun:[.97,1.02,1.11],ridges:['#b1bbc4','#8094a6'], floor:'#828261', fog:[.78,.80,.69], far:148},
  roman: {sky:['#467ca6','#9ec1d2','#ffe8c6'],sun:[1.13,1.03,.86],ridges:['#bbbbb2','#96987c'], floor:'#939a67', fog:[.82,.81,.68], far:165},
  weimar: {sky:['#476f99','#a1bdcc','#efd0a9'],sun:[1.10,1.02,.92],ridges:['#a6b0b0','#829389'], floor:'#908569', fog:[.73,.76,.72], far:137}
};

// One footfall every pi radians at normal walking cadence.
function villageWarmth(x){
  const half=10*Math.PI*5.2/6.65;
  const t=Math.max(0,Math.min(1,.5+(x-66)/(2*half)));
  return t*t*(3-2*t);
}
function villageColor(a,b,t){
  const from=parseInt(a.slice(1),16),to=parseInt(b.slice(1),16);
  const channel=shift=>Math.round(((from>>shift)&255)*(1-t)+((to>>shift)&255)*t);
  return '#'+((channel(16)<<16)|(channel(8)<<8)|channel(0)).toString(16).padStart(6,'0');
}
let lastVillageX, lastVillagePalette;
function villageLight(x){
  const a=graphScenes.stone,b=graphScenes.summer,t=villageWarmth(x);
  if(t===0)return a;
  if(t===1)return b;
  if(x===lastVillageX)return lastVillagePalette;
  const colors=k=>a[k].map((v,i)=>villageColor(v,b[k][i],t));
  const vector=k=>a[k].map((v,i)=>v+(b[k][i]-v)*t);
  lastVillageX=x;
  return lastVillagePalette={sky:colors('sky'),ridges:colors('ridges'),
    floor:villageColor(a.floor,b.floor,t),sun:vector('sun'),fog:vector('fog'),far:a.far+(b.far-a.far)*t};
}
function sceneGraphics() {
  if(examMode)return duskScenes[trailEra()];
  return discoveryInside ? (stone?graphScenes.cave:graphScenes.castle) : castleInside ? graphScenes.castle : egypt?graphScenes.egypt:medieval ? graphScenes.medieval : hall ? graphScenes.hall : cave ? graphScenes.cave : stone ? villageLight(px) :
    roman ? (kBlend()?{...graphScenes.roman,far:graphScenes.roman.far*(1-kBlend())+43*kBlend(),fog:graphScenes.roman.fog.map((c,i)=>c+([.64,.69,.7][i]-c)*kBlend())}:graphScenes.roman) : graphScenes.weimar;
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
varying highp vec3 townPos;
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
  townPos=pos;
  surfaceNormal=normal;
  surface=material;
  depth=d;
}`;

const chronosFragmentSource = `
precision mediump float;
varying vec4 color;
varying vec3 worldPos;
#ifdef GL_FRAGMENT_PRECISION_HIGH
varying highp vec3 townPos;
#define CITYP highp
#else
#define CITYP mediump
#define townPos worldPos
#endif
varying vec3 surfaceNormal;
varying float surface;
varying float depth;
uniform vec3 fog;
uniform float farPlane;
uniform float caveLight;
uniform float wildMist;
uniform float detail;
uniform float hallClock;
uniform float hallLight;
uniform float hallQuality;
uniform float worldLook;
uniform vec2 portalPosition[4];
uniform vec3 portalColor[4];
uniform vec3 hallEye;
uniform vec3 sunTint;
uniform float worldClock;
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
CITYP float cityHash(CITYP vec2 p){
 CITYP vec3 q=fract(vec3(p.xyx)*.1031);
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
CITYP float cityNoise(CITYP vec2 p){
 CITYP vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(cityHash(i),cityHash(i+vec2(1.,0.)),f.x),mix(cityHash(i+vec2(0.,1.)),cityHash(i+1.),f.x),f.y);
}
// CHRONOS 5.5.18 - continuous rural terrain, independent of the mesh grid.
float south18(float t){
 return .45*smoothstep(74.,80.,t)+.45*smoothstep(80.,87.,t)+1.35*smoothstep(87.,96.,t)+.60*smoothstep(96.,106.,t);
}
float side18(float r,float s){
 return -5.+(s<0.?(-.45*smoothstep(60.,67.,r)-1.35*smoothstep(67.,77.,r)-1.4*smoothstep(77.,87.,r)-.6*smoothstep(87.,98.,r)):
 (.35*smoothstep(60.,67.,r)+1.35*smoothstep(67.,76.,r)+1.5*smoothstep(76.,88.,r)-.1*smoothstep(88.,98.,r)));
}
float road18(CITYP vec2 p,float rough){
 float x=p.x,z=p.y,r=abs(x),south=-z;
 float axis=abs(x-south18(south));
 if(z>33.)axis=abs(x+.18*smoothstep(38.5,45.7,z)+.25*sin(z*.18)*smoothstep(45.,63.,z));
 float mainWidth=mix(2.4,1.9,smoothstep(47.,116.,abs(z)));
 float main=(1.-smoothstep(mainWidth-.7,mainWidth+1.65,axis+rough))*
  (1.-smoothstep(105.,124.,south))*(1.-smoothstep(76.,92.,z));
 float side=(1.-smoothstep(1.45,3.8,abs(z-side18(r,x))+rough))*(1.-smoothstep(95.,116.,r));
 float crossroad=(1.-smoothstep(1.15,3.25,abs(z-36.-.35*sin(x*.13))+rough))*(1.-smoothstep(36.,96.,r))*.75;
 return max(main,max(side,crossroad));
}
vec3 rutInfo18(CITYP vec2 p){
 float r=abs(p.x),s=-p.y;
 if(r>47.&&abs(p.y+5.)<10.)return vec3(p.y-side18(r,p.x),r-50.,smoothstep(49.,55.,r)*(1.-smoothstep(85.,99.,r)));
 if(s>62.&&r<9.)return vec3(p.x-south18(s),s-65.,smoothstep(64.,69.,s)*(1.-smoothstep(92.,106.,s)));
 if(r<6.&&p.y>10.&&p.y<23.5)return vec3(p.x-.16*smoothstep(17.9,22.9,p.y),p.y-11.,smoothstep(11.,15.,p.y)*(1.-smoothstep(21.,23.5,p.y)));
 if(r<6.&&p.y>32.5&&p.y<46.)return vec3(p.x+.18*smoothstep(38.5,45.7,p.y),p.y-33.2,smoothstep(32.8,34.8,p.y)*(1.-smoothstep(39.,45.7,p.y)));
 return vec3(10.,0.,0.);
}
vec3 tracks18(vec3 base,vec3 soil,CITYP vec2 p,float rough,float grit){
 vec3 run=rutInfo18(p);
 float strength=run.z;
 if(strength<.001)return base;
 float t=run.y,side=run.x;
 float warp=.055*sin(t*1.41)+.023*sin(t*4.25);
 float lateral=side+warp;
 float d=abs(abs(lateral)-(.88+.04*sin(t*.71)));
 float width=(.19+.045*sin(t*2.7)+.035*rough)*(.66+.34*strength);
 // Abrasion and muddy shoulders fade both across the road and along it.
 float footprint=(1.-smoothstep(1.08,2.9,abs(side)+rough*.52))*strength;
 float worn=(1.-smoothstep(width*.45,width+.16,d+rough*.09))*strength;
 float groove=(1.-smoothstep(.055,width*.83,d+rough*.06))*strength;
 vec3 c=mix(base,soil,footprint*.66);
 c=mix(c,soil*vec3(.86,.81,.74),worn*.52);
 c=mix(c,soil*vec3(.55,.53,.49),groove*.83);
 float puddle=smoothstep(.57,.84,cityNoise(vec2(t*.67,sign(lateral)*5.)))*groove;
 c=mix(c,vec3(.28,.29,.26)+.04*grit,puddle*.64);
 return c;
}
float bankBend18(float a){return clamp((abs(a)-8.)/32.,0.,1.)*(2.45*sin(a*.096)+1.2*sin(a*.18));}
vec3 landscape18(CITYP vec2 p,float dist,float quality){
 float broad=cityNoise(p*.31),variation=cityNoise(p*.082);
 float grain=cityNoise(p*6.)-.5;
 float micro=0.;
 if(dist<45.)micro=(cityNoise(p*19.)-.5)*(1.-smoothstep(18.,45.,dist));
 float rough=(cityNoise(p*1.25)-.5)*1.25+grain*.32;
 vec3 grass=mix(vec3(.43,.50,.30),vec3(.59,.62,.36),variation*.65+broad*.35);
 grass*=1.+.23*grain+.16*micro;
 // Field edges and gravel are also blended, not painted as hard rectangles.
 float field=max(smoothstep(-85.,-80.,p.x)*(1.-smoothstep(-38.,-33.,p.x))*smoothstep(44.,49.,p.y)*(1.-smoothstep(82.,87.,p.y)),
  smoothstep(76.,81.,p.x)*(1.-smoothstep(111.,116.,p.x))*smoothstep(-40.,-35.,p.y)*(1.-smoothstep(-19.,-15.,p.y)));
 grass=mix(grass,vec3(.60,.55,.37)*(1.+.17*grain+.15*micro),field*.87);
 vec3 soil=vec3(.53,.43,.31)*(1.+.23*grain+.24*micro+.24*(broad-.5));
 float wear=road18(p,rough);
 float patch=cityNoise(p*1.85+vec2(4.,2.));
 wear=clamp(wear+(patch-.54)*.28*4.*wear*(1.-wear),0.,1.);
 vec3 c=mix(grass,soil,wear);
 // Smooth sandy, waterlogged margin at the river; the wooden deck remains intact.
 float start=floor(p.x/8.)*8.;
 float stream=28.+mix(bankBend18(start),bankBend18(start+8.),fract(p.x/8.));
 float bank=(1.-smoothstep(4.0,6.4,abs(p.y-stream)+rough*.35))*(1.-wear*.84);
 c=mix(c,vec3(.55,.47,.30)*(1.+.14*grain),bank*.86);
 return tracks18(c,soil,p,rough,grain);
}

// Roman roads and sun-weathered Italian ground, not the twentieth-century road material.
float strip19(float d,float inner,float outer,float noise19){return 1.-smoothstep(inner,outer,abs(d)+noise19);}
vec2 road19(CITYP vec2 p,float rough){
 float x=p.x,z=p.y,r=abs(x);
 float cityClip=(1.-smoothstep(61.,70.,r))*smoothstep(-66.,-58.,z)*(1.-smoothstep(58.,66.,z));
 float along=min(min(abs(x+48.),abs(x+14.)),min(abs(x),abs(x-48.)));
 float across=min(abs(z+35.),min(abs(z-12.),abs(z-42.)));
 float city=max(strip19(along,2.1,4.0,rough),strip19(across,2.15,4.15,rough))*cityClip;
 float palatin=strip19(x+46.,.9,2.8,rough)*smoothstep(13.,20.,z)*(1.-smoothstep(57.,64.,z));
 float south=strip19(z+62.,1.55,3.8,rough)*(1.-smoothstep(60.,70.,r));
 float exitSouth=strip19(x-48.,1.35,3.5,rough)*smoothstep(-78.,-72.,z)*(1.-smoothstep(-56.,-50.,z));
 float harbour=strip19(z-62.,1.45,3.7,rough)*(1.-smoothstep(62.,72.,r));
 float bridgeLink=strip19(r-40.,2.05,3.95,rough)*smoothstep(59.,65.,z)*(1.-smoothstep(157.,169.,z));
 float connector=strip19(r-(48.-8.*smoothstep(42.,62.,z)),1.5,3.8,rough)*smoothstep(39.,47.,z)*(1.-smoothstep(65.,72.,z));
 float farBank=step(96.,z)*(1.-smoothstep(155.,169.,z))*(1.-smoothstep(61.,72.,r));
 float farRoad=farBank*max(strip19(min(abs(z-102.),min(abs(z-122.),abs(z-142.))),1.45,3.75,rough),
  strip19(min(abs(x),abs(r-40.)),1.6,3.65,rough));
 float forum=(1.-smoothstep(6.7,10.,abs(x+14.)+rough))*(1.-smoothstep(3.,7.6,abs(z-12.)+rough))*.93;
 float compacted=max(max(city,palatin),max(max(south,exitSouth),max(connector,max(harbour,max(bridgeLink,farRoad)))));
 float stone=max(forum,max(city*(.33+.67*(1.-smoothstep(22.,59.,r)))*(1.-smoothstep(41.,63.,abs(z))),max(connector*.56,max(harbour*.61,max(bridgeLink*.62,farRoad*.62)))));
 return vec2(max(compacted,forum),stone);
}
vec3 romanLand19(CITYP vec2 p,float distance19){
 float fieldNoise=cityNoise(p*.075), broad=cityNoise(p*.39);
 float fine=cityNoise(p*8.)-.5;
 float near19=1.-smoothstep(20.,51.,distance19);
 float grit=0.;
 if(near19>.01)grit=(cityNoise(p*28.)-.5)*near19;
 float rough=(cityNoise(p*1.17)-.5)*1.48+fine*.38;
 vec3 grass=mix(vec3(.39,.46,.25),vec3(.62,.63,.36),fieldNoise*.75+broad*.25);
 grass*=1.+.18*fine+.17*grit;
 float dried=smoothstep(.57,.86,cityNoise(p*.93+.3));
 grass=mix(grass,vec3(.65,.57,.37)*(1.+.13*fine),dried*.42);
 float field=max(smoothstep(8.,14.,p.x)*(1.-smoothstep(32.,37.,p.x))*smoothstep(44.,49.,p.y)*(1.-smoothstep(65.,70.,p.y)),
 smoothstep(-62.,-57.,p.x)*(1.-smoothstep(-34.,-29.,p.x))*smoothstep(-62.,-57.,p.y)*(1.-smoothstep(-39.,-35.,p.y)));
 grass=mix(grass,vec3(.64,.56,.33)*(1.+.16*fine+.14*grit),field*.73);
 vec2 road=road19(p,rough);
 vec3 earth=vec3(.62,.51,.37)*(1.+.22*fine+.20*grit+.29*(broad-.5));
 float scuff=smoothstep(.56,.82,cityNoise(p*vec2(2.4,.74)));
 earth*=1.-scuff*.12;
 vec3 c=mix(grass,earth,road.x);
 if(road.y>.005){
  CITYP vec2 q=p*vec2(2.05,2.35);
  q+=vec2(cityNoise(p*1.8),cityNoise(p*2.15+vec2(2.,7.)))*.32;
  CITYP float row=floor(q.y);
  q.x+=row*.49+cityHash(vec2(row,7.))*.28;
  CITYP vec2 cell=floor(q);
  vec2 f=abs(fract(q)-.5);
  float e=pow(pow(f.x,3.)+pow(f.y,3.),.33333)+fine*.035;
  float seam=smoothstep(.414,.503,e);
  float bevel=smoothstep(.32,.43,e)*(1.-seam);
  float variation=cityHash(cell);
  vec3 slab=mix(vec3(.33,.32,.29),vec3(.57,.52,.45),variation);
  slab*=1.+fine*.11+grit*.22-bevel*.18;
  slab=mix(slab,vec3(.33,.29,.23),seam*.82);
  // Individual stones at the margins disappear amongst earth and gravel.
  float reveal=smoothstep(.02,.85,road.y+(cityHash(cell+7.)-.5)*.24);
  c=mix(c,slab,reveal*.90);
 }
 float bank=1.-smoothstep(.2,3.25,min(abs(p.y-72.),abs(p.y-96.))+rough*.45);
 c=mix(c,vec3(.55,.48,.32)*(1.+.20*fine),bank*.57*(1.-road.x));
 return c;
}

// 5.5.20: continuous, world-coordinate ground materials for three eras.
vec3 weimarLand20(CITYP vec2 p,float dep){
 float macro=cityNoise(p*.13),rough=cityNoise(p*.73),grain=cityNoise(p*16.);
 float dx=min(min(abs(p.x+48.),abs(p.x+14.)),min(abs(p.x),abs(p.x-48.)));
 float dz=min(abs(p.y+35.),min(abs(p.y-12.),abs(p.y-42.)));
 float golden=smoothstep(69.,76.,p.x);
 float avenue=min(abs(p.x-76.),min(abs(p.x-112.),abs(p.x-152.)));
 float center=mix(min(dx,dz),min(avenue,dz),golden);
 float city=(1.-smoothstep(66.,145.,abs(p.y)))*(1.-smoothstep(60.,147.,-p.x))*(1.-smoothstep(174.,254.,p.x));
 float width=mix(3.0,4.0,golden);
 float edge=center+(rough-.5)*.8;
 float road=1.-smoothstep(width-.4,width+.65,edge);
 float verge=1.-smoothstep(width+1.1,width+3.0,edge);
 float walk=smoothstep(width-.20,width+.38,center)*(1.-smoothstep(width+1.65,width+2.35,edge))*city;
 vec3 grass=mix(vec3(.30,.39,.20),vec3(.47,.52,.28),macro)*(.87+.25*rough+.15*(grain-.5));
 vec3 dust=vec3(.58,.50,.39)*(.87+.25*rough+.12*(grain-.5));
 CITYP vec2 q=p*vec2(3.75,4.7);q+=vec2(cityNoise(p*3.1),cityNoise(p*3.7+6.))*.17;
 q.x+=mod(floor(q.y),2.)*.5;vec2 f=fract(q);
 float seam=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
 float mortar=1.-smoothstep(.025,.11,seam+(grain-.5)*.035);
 float variation=cityHash(floor(q));
 vec3 cobble=mix(vec3(.43,.43,.40),vec3(.59,.56,.49),variation)*(.88+.21*rough+.10*(grain-.5));
 cobble=mix(cobble,vec3(.31,.30,.28),mortar*.54*(1.-smoothstep(30.,65.,dep)));
 float worn=cityNoise(p*vec2(.8,.19));
 cobble=mix(cobble,dust,smoothstep(.57,.86,worn)*.30);
 vec3 sidewalk=vec3(.66,.62,.53)*(.91+.14*rough-.10*(1.-smoothstep(.02,.07,abs(fract(p.x*.9)-.5))));
 vec3 c=mix(grass,dust,verge*.86);
 c=mix(c,sidewalk,walk*.91);
 c=mix(c,mix(dust,cobble,city),road);
 float bankCenter=32.+sign(p.y)*2.8*(1.-cos(max(0.,abs(p.y)-72.)/19.));
 float bank=(1.-smoothstep(4.1,7.4,abs(p.x-bankCenter)))*(1.-road);
 return mix(c,vec3(.41,.44,.28)*(.85+.3*rough),bank*.6);
}
float trailSeg20(CITYP vec2 p,CITYP vec2 a,CITYP vec2 b){
 vec2 left=min(a,b)-vec2(3.2),right=max(a,b)+vec2(3.2);
 if(p.x<left.x||p.x>right.x||p.y<left.y||p.y>right.y)return 100.;
 CITYP vec2 ab=b-a;return length(p-a-ab*clamp(dot(p-a,ab)/dot(ab,ab),0.,1.));
}
float villageTrails20(CITYP vec2 p){
 float d=100.;
 if(p.x<60.||p.x>202.||p.y< -30.||p.y>34.)return d;
 d=min(d,trailSeg20(p,vec2(64.0,0.0),vec2(70.0,0.0)));
 d=min(d,trailSeg20(p,vec2(70.0,0.0),vec2(81.0,6.0)));
 d=min(d,trailSeg20(p,vec2(81.0,6.0),vec2(91.0,4.0)));
 d=min(d,trailSeg20(p,vec2(91.0,4.0),vec2(101.0,8.0)));
 d=min(d,trailSeg20(p,vec2(101.0,8.0),vec2(110.0,3.0)));
 d=min(d,trailSeg20(p,vec2(110.0,3.0),vec2(122.0,8.0)));
 d=min(d,trailSeg20(p,vec2(122.0,8.0),vec2(132.0,0.0)));
 d=min(d,trailSeg20(p,vec2(132.0,0.0),vec2(136.0,0.0)));
 d=min(d,trailSeg20(p,vec2(136.0,0.0),vec2(144.0,0.0)));
 d=min(d,trailSeg20(p,vec2(144.0,0.0),vec2(158.0,-4.0)));
 d=min(d,trailSeg20(p,vec2(158.0,-4.0),vec2(171.0,-2.0)));
 d=min(d,trailSeg20(p,vec2(171.0,-2.0),vec2(184.0,0.0)));
 d=min(d,trailSeg20(p,vec2(184.0,0.0),vec2(198.0,0.0)));
 d=min(d,trailSeg20(p,vec2(82.0,6.0),vec2(80.0,21.0)));
 d=min(d,trailSeg20(p,vec2(92.0,4.0),vec2(93.0,-10.0)));
 d=min(d,trailSeg20(p,vec2(93.0,-10.0),vec2(107.0,-8.0)));
 d=min(d,trailSeg20(p,vec2(107.0,-8.0),vec2(113.0,-13.0)));
 d=min(d,trailSeg20(p,vec2(113.0,-13.0),vec2(118.0,-24.0)));
 d=min(d,trailSeg20(p,vec2(111.0,4.0),vec2(113.0,19.0)));
 d=min(d,trailSeg20(p,vec2(113.0,19.0),vec2(121.0,26.0)));
 d=min(d,trailSeg20(p,vec2(121.0,26.0),vec2(132.0,20.0)));
 d=min(d,trailSeg20(p,vec2(132.0,20.0),vec2(149.0,27.0)));
 d=min(d,trailSeg20(p,vec2(149.0,27.0),vec2(171.0,28.0)));
 d=min(d,trailSeg20(p,vec2(171.0,28.0),vec2(177.0,29.0)));
 d=min(d,trailSeg20(p,vec2(136.0,0.0),vec2(148.0,-8.0)));
 d=min(d,trailSeg20(p,vec2(148.0,-8.0),vec2(149.0,-17.0)));
 d=min(d,trailSeg20(p,vec2(149.0,-17.0),vec2(158.0,-25.0)));
 d=min(d,trailSeg20(p,vec2(158.0,-25.0),vec2(173.0,-24.0)));
 d=min(d,trailSeg20(p,vec2(144.0,0.0),vec2(150.0,9.0)));
 d=min(d,trailSeg20(p,vec2(150.0,9.0),vec2(159.0,10.0)));
 d=min(d,trailSeg20(p,vec2(159.0,10.0),vec2(171.0,6.0)));
 d=min(d,trailSeg20(p,vec2(171.0,6.0),vec2(184.0,0.0)));
 return d;
}
vec3 stoneLand20(CITYP vec3 p,vec3 n,float dep){
 CITYP vec2 v=p.xz;float b=cityNoise(v*.11),r=cityNoise(v*.69),g=cityNoise(v*13.);
 float summer=smoothstep(41.43,90.57,p.x);
 vec3 cold=mix(vec3(.34,.38,.28),vec3(.59,.57,.41),b);
 vec3 warm=mix(vec3(.34,.45,.20),vec3(.56,.59,.32),b);
 vec3 c=mix(cold,warm,summer)*(.85+.22*r+.15*(g-.5));
 float snowA=(1.-smoothstep(-36.,-27.,v.y))*smoothstep(-1.,8.,v.x)*(1.-smoothstep(49.,61.,v.x));
 float snowB=smoothstep(27.,41.,v.y)*smoothstep(-60.,-48.,v.x)*(1.-smoothstep(-16.,-8.,v.x));
 float snow=max(max(snowA,snowB)*smoothstep(.38,.70,b+.27*r),smoothstep(5.5,9.,p.y+2.3*(b-.5))*(1.-summer));
 float marsh=smoothstep(1.,9.,v.x)*(1.-smoothstep(29.,40.,v.x))*smoothstep(-18.,-7.,v.y)*(1.-smoothstep(18.,29.,v.y));
 vec3 swamp=mix(vec3(.24,.31,.17),vec3(.42,.39,.25),r)*(.87+.22*b+.1*g);
 c=mix(c,swamp,marsh*.90);
 float alpine=smoothstep(68.,82.,v.x)*(1.-smoothstep(145.,162.,v.x))*(1.-smoothstep(-58.,-45.,v.y));
 float rock=max(alpine*smoothstep(2.,7.,p.y),smoothstep(.28,.65,1.-n.y));
 vec3 stone=mix(vec3(.37,.40,.41),vec3(.61,.59,.53),r)*(.85+.22*b+.18*(g-.5));
 c=mix(c,stone,rock*.94);
 snow=max(snow,alpine*smoothstep(14.,21.,p.y+3.*(b-.5))*smoothstep(.3,.72,n.y));
 vec3 ice=mix(vec3(.69,.75,.73),vec3(.91,.93,.90),r)*(.92+.13*g);
 c=mix(c,ice,snow);
 float route=1.-smoothstep(.65,2.5,villageTrails20(v)+(r-.5)*.86);
 float otzi=108.+4.*clamp((-v.y-17.)/10.,0.,1.);
 float foot=(1.-smoothstep(.53,1.96,abs(v.x-otzi)+(r-.5)*.6))*smoothstep(-67.,-57.,v.y)*(1.-smoothstep(-5.,1.,v.y));
 return mix(c,mix(vec3(.58,.49,.33),vec3(.71,.64,.48),b)*(.88+.16*r+.1*g),max(route,foot)*.86);
}
vec3 nileLand20(CITYP vec2 p,float dep){
 float a=abs(p.x),b=cityNoise(p*.11),r=cityNoise(p*.78),g=cityNoise(p*18.);
 float fertile=42.+3.*sin(.28*p.y)+4.*cos(.14*p.y);
 float green=(1.-smoothstep(fertile-3.,fertile+8.,a+(b-.5)*8.))*(.65+.35*r);
 float wet=1.-smoothstep(10.3,14.,a+(r-.5)*.85);
 float ripple=sin(p.x*7.7+p.y*2.7+cityNoise(p*.29)*7.);
 vec3 sand=mix(vec3(.70,.51,.29),vec3(.87,.70,.44),b)*(.90+.17*r+.09*(g-.5)+.035*ripple);
 vec3 field=mix(vec3(.34,.43,.20),vec3(.63,.61,.31),b)*(.88+.20*r+.12*(g-.5));
 vec3 bank=mix(vec3(.43,.39,.23),vec3(.64,.53,.31),r)*(.92+.13*g);
 vec3 c=mix(sand,field,green);
 c=mix(c,bank,wet*.91);
 float track=16.3+1.07*sin(p.y*.215)+.71*cos(p.y*.32);
 float route=1.-smoothstep(1.05,2.8,abs(a-track)+(r-.5)*.70);
 float crossing=min(abs(p.y+23.-1.44*sin((a-10.)*.24)),min(abs(p.y-1.-1.44*sin((a-10.)*.24)),abs(p.y-24.-1.44*sin((a-10.)*.24))));
 float branch=(1.-smoothstep(.65,2.4,crossing+(r-.5)*.65))*(1.-smoothstep(35.,40.,a));
 vec3 foot=vec3(.83,.65,.42)*(.91+.15*r+.12*(g-.5));
 float worn=smoothstep(.40,.75,cityNoise(p*vec2(1.7,.32)));
 foot*=.92+.10*worn;
 return mix(c,foot,max(route,branch)*.92);
}

void main(){
  vec3 lightColor=color.rgb;
  if(color.a>.98){
    vec3 n=abs(surfaceNormal);
    vec2 uv=n.y>.58 ? worldPos.xz :
      (n.x>n.z ? vec2(worldPos.z,worldPos.y) : worldPos.xy);
    float outdoorDetail=hallLight<.5 && hallQuality>1.5 ? 1.-smoothstep(27.,62.,depth) : 0.;
    if(surface>7.5 && surface<8.5){
      float wave=sin(worldPos.x*.83+worldPos.z*2.15+worldClock*1.35);
      float crossWave=sin(worldPos.x*2.71-worldPos.z*1.48-worldClock*.91);
      float sheen=smoothstep(.78,1.70,wave*.76+crossWave);
      vec3 waterHue=mix(vec3(.64,.93,1.09),vec3(1.09,1.12,.91),.5+.5*crossWave);
      lightColor=lightColor*waterHue*(.90+.10*wave)+sheen*vec3(.19,.23,.24);
      if(outdoorDetail>.01){
        float ripple=sin(worldPos.x*4.8+worldPos.z*6.4+worldClock*2.7+crossWave);
        vec3 viewDir=normalize(hallEye-worldPos);
        float grazing=pow(1.-clamp(abs(viewDir.y),0.,1.),3.);
        vec3 reflection=mix(lightColor,vec3(.44,.62,.68),grazing*.36);
        float glint=smoothstep(.70,1.45,ripple*.62+crossWave)*grazing;
        lightColor=mix(lightColor,reflection+glint*vec3(.19,.20,.16),outdoorDetail);
      }
      if(hallQuality>2.5){
        CITYP vec2 p=townPos.xz;
        float reach=1.-smoothstep(15.,70.,depth);
        float a=sin(dot(p,vec2(5.3,9.1))+worldClock*3.1+sin(p.y*.51)*1.6);
        float b=sin(dot(p,vec2(-13.1,4.7))-worldClock*2.7+sin(p.x*.72));
        vec3 waveNormal=normalize(vec3(a*.13+b*.045,1.,b*.12+a*.035));
        vec3 eye=normalize(hallEye-townPos);
        vec3 sun=normalize(vec3(-.62,.68,.39));
        float glitter=pow(max(0.,dot(reflect(-sun,waveNormal),eye)),24.);
        float fresnel=pow(1.-clamp(abs(dot(waveNormal,eye)),0.,1.),3.);
        vec3 reflection=mix(lightColor,vec3(.59,.75,.83),.17+.54*fresnel);
        lightColor=mix(lightColor,reflection+vec3(.27,.29,.26)*glitter*reach+.024*(a+b),.71);
      }
      gl_FragColor=vec4(mix(lightColor,fog,smoothstep(farPlane*.25,farPlane,depth)*.90),1.);
      return;
    }
    if(surface>5.5 && surface<7.5){
      float t=hallClock;
      vec2 stream=vec2(uv.x*1.14,uv.y*.83-t*.52);
      float bend=noise(stream*.82+vec2(-t*.21,t*.10));
      float vapor=noise(stream*1.44+vec2(bend*1.90,t*.071));
      float billow=noise(stream*.68+vec2(t*.15,-t*.10));
      float veil=smoothstep(.22,.96,vapor*.60+billow*.40);
      if(hallLight>.5 && hallQuality>1.5 && surface<6.5){
        float fine=noise(stream*3.1+vec2(bend*2.7,-t*.21));
        float folds=noise(stream*1.05+vec2(vapor*2.2,billow*1.3));
        veil=clamp(veil*.65+folds*.28+fine*.15,0.,1.);
      }
      float rim=.22*(1.-smoothstep(.48,4.7,uv.y));
      float strength=surface<6.5?1.:.48;
      lightColor=lightColor*(.70+1.12*veil*strength)+
        vec3(.90,.86,.97)*(pow(veil,2.4)*.36*strength+rim*.30);
      gl_FragColor=vec4(mix(lightColor,fog,smoothstep(27.,76.,depth)*.62),1.);
      return;
    }
    if(surface>26.5&&surface<27.5)lightColor=weimarLand20(townPos.xz,depth);
    if(surface>27.5&&surface<28.5)lightColor=stoneLand20(townPos,n,depth);
    if(surface>28.5&&surface<29.5)lightColor=nileLand20(townPos.xz,depth);
    if(surface>29.5&&surface<30.5){
      CITYP vec2 p=n.x>n.z?townPos.zy:townPos.xy;
      if(n.y>.72)p=townPos.xz;
      float age=cityNoise(p*.83),grit=cityNoise(p*19.)-.5;
      CITYP vec2 q=p*vec2(2.15,3.8);q.x+=.5*mod(floor(q.y),2.);
      q+=vec2(cityNoise(p*4.1),cityNoise(p*5.7))*.12;
      vec2 f=fract(q);float seams=1.-smoothstep(.025,.095,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));
      float eroded=smoothstep(.48,.78,age);
      float brick=cityHash(floor(q))-.5;
      lightColor*=.92+.17*age+.15*grit+(brick*.19-seams*.20)*eroded;
      lightColor*=1.-.15*(1.-smoothstep(.1,.8,townPos.y));
    }
    if(surface>30.5&&surface<31.5){
      CITYP vec2 p=townPos.xz;
      if(hallQuality>2.5&&n.y<.34)p=n.x>n.z?townPos.zy:townPos.xy;
      float age=cityNoise(p*.73),fiber=cityNoise(p*vec2(4.,38.));
      float shafts=cityNoise(p*vec2(2.,67.));
      lightColor*=.86+.25*fiber+.19*shafts+.15*(age-.5);
      lightColor*=.94+.10*sin(p.x*17.+cityNoise(p*3.)*2.);
    }
    if(surface>31.5&&surface<32.5){
      CITYP vec2 p=n.y>.72?townPos.xz:(n.x>n.z?townPos.zy:townPos.xy);
      float strata=sin(p.y*8.+cityNoise(p*.65)*5.+cityNoise(p*2.7)*1.7);
      float chips=cityNoise(p*8.5),age=cityNoise(p*.61);
      lightColor*=.88+.20*age+.16*chips+.055*strata+.10*(cityNoise(p*28.)-.5);
    }
    if(surface>35.5&&surface<36.5&&hallQuality>2.5){
      CITYP vec2 p=n.x>n.z?townPos.zy:townPos.xy;
      if(n.y>.55)p=townPos.xz;
      float cluster=cityNoise(p*3.9),leaf=cityNoise(p*27.5);
      float reach=1.-smoothstep(8.,34.,depth);
      lightColor*=.84+.23*cluster+.12*leaf;
      lightColor+=reach*smoothstep(.57,.87,leaf)*vec3(.047,.075,.016);
    }
    if(surface>34.5&&surface<35.5){
      CITYP vec2 p=n.x>n.z?townPos.zy:townPos.xy;
      if(n.y>.72)p=townPos.xz;
      float age=cityNoise(p*.63),grit=cityNoise(p*16.);
      float fibre=cityNoise(p*vec2(83.,9.));
      float erosion=smoothstep(.55,.82,cityNoise(p*2.0));
      lightColor*=.88+.20*age+.15*grit+.08*fibre-.10*erosion;
      lightColor*=.89+.11*smoothstep(.05,.70,townPos.y);
    }
    if(surface>33.5&&surface<34.5){
      CITYP vec2 p=townPos.xz;lightColor*=.83+.23*cityNoise(p*.63)+.13*cityNoise(p*16.);
    }
    if(surface>32.5&&surface<33.5){
      CITYP vec2 p=n.x>n.z?townPos.zy:townPos.xy;
      if(n.y>.93)p=townPos.xz;
      CITYP vec2 q=p*vec2(1.05,2.1);q.x+=.5*mod(floor(q.y),2.);
      vec2 f=fract(q);float edge=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
      float joint=1.-smoothstep(.014,.065,edge);
      float age=cityNoise(p*.71),g=cityNoise(p*19.);
      lightColor*=.93+.18*(cityHash(floor(q))-.5)+.13*age+.075*g-.19*joint*(1.-smoothstep(42.,105.,depth));
    }
    if(surface>25.5&&surface<26.5){
      CITYP vec2 p=townPos.xz;
      float age=cityNoise(p*.47);
      float fine=cityNoise(p*17.)-.5;
      float mineral=cityNoise(p*1.6);
      lightColor*=.91+.17*age+.12*fine+.085*mineral;
      float crown=pow(1.-clamp(abs(townPos.x)/22.,0.,1.),1.8);
      // Soft indirect warm light reflected upwards by the lanterns and central floor.
      lightColor+=vec3(.052,.045,.032)*crown;
    }
    if(surface>22.5&&surface<23.5){
      lightColor=romanLand19(townPos.xz,depth);
    }
    if(surface>23.5&&surface<24.5){
      CITYP vec2 p=n.x>n.z?townPos.zy:townPos.xy;
      if(n.y>.72)p=townPos.xz;
      float age=cityNoise(p*.63),grit=cityNoise(p*20.)-.5;
      float stains=(1.-smoothstep(.25,1.4,townPos.y))*cityNoise(p*vec2(1.9,.65));
      lightColor*=.91+.18*age+.15*grit-.15*stains;
      lightColor=mix(lightColor,lightColor*vec3(.77,.74,.66),stains*.32);
    }
    if(surface>24.5&&surface<25.5){
      CITYP vec2 p=townPos.xz;
      vec2 cell=p*vec2(4.0,3.4);
      float row=floor(cell.y);
      vec2 q=fract(cell);
      float rib=pow(max(0.,sin(q.x*3.141592)),2.0);
      float seam=1.-smoothstep(.02,.13,min(q.y,1.-q.y));
      float channel=1.-smoothstep(.08,.27,min(q.x,1.-q.x));
      lightColor*=.86+.25*rib-.19*seam-.11*channel+.17*(cityHash(floor(cell))-.5)+.07*(cityNoise(p*23.)-.5);
    }
    if(surface>19.5&&surface<20.5){
      lightColor=landscape18(townPos.xz,depth,hallQuality);
    }
    if((surface>10.5&&surface<19.5)||(surface>20.5&&surface<22.5)){
      CITYP vec2 uv14=n.y>.58 ? townPos.xz :
        (n.x>n.z ? vec2(townPos.z,townPos.y) : townPos.xy);
      float near14=1.-smoothstep(4.,15.+hallQuality*4.,depth);
      float micro14=1.-smoothstep(2.,6.+hallQuality*3.,depth);
      float weather=cityNoise(uv14*1.23);
      float grit=cityNoise(uv14*12.)-.5;
      float fine=0.;
      if(near14>.01)fine=(cityNoise(uv14*38.)-.5)*near14;
      if(hallQuality>.5&&micro14>.01)fine+=(cityNoise(uv14*93.)-.5)*micro14;
      if(surface<11.5){
        float scratch=cityNoise(uv14*vec2(12.,42.)+grit*.22);
        float grainy=cityNoise(uv14*vec2(19.,23.))-.5;
        float age=cityNoise(uv14*vec2(1.7,.32)+vec2(1.2,0.))-.5;
        float pit=smoothstep(.34,.55,fine+.28*grit);
        float damp=(1.-smoothstep(.15,1.20+weather*.55,uv14.y))*smoothstep(.23,.66,cityNoise(uv14*vec2(2.4,.8)));
        lightColor*=.99+.14*(weather-.5)+.12*grit+.20*fine+.068*(scratch-.5)+.095*grainy+.16*age-.13*pit-.19*damp;
        lightColor=mix(lightColor,lightColor*vec3(.77,.83,.66),damp*.30);
        lightColor*=.80+.20*smoothstep(.30,1.05+weather*.44,uv14.y);
        lightColor*=.92+.08*smoothstep(.0,.11,abs(fract((uv14.y-.45)/1.75)-.05));
      }else if(surface<13.5){
        vec2 timber=surface<12.5?uv14:uv14.yx;
        float fibre=timber.x*81.+cityNoise(timber*vec2(9.,1.4))*5.;
        float knot=cityNoise(timber*vec2(12.,2.8));
        float weatheredWood=cityNoise(timber*vec2(29.,3.2))-.5;
        lightColor*=.94+.23*grit+.15*fine+.075*near14*sin(fibre)+.19*weatheredWood+.13*knot+.14*(weather-.5);
      }else if(surface<14.5){
        vec2 st=uv14*vec2(2.4,5.25)+.048*grit+.025*fine;
        st.x+=floor(st.y)*.49;
        vec2 b=abs(fract(st)-.5);
        float edge=max(b.x,b.y);
        float joint=smoothstep(.418,.495,edge);
        lightColor*=.82+.34*cityHash(floor(st))+.16*grit+.2*fine+.16*smoothstep(.32,.43,edge);
        lightColor=mix(lightColor,vec3(.27,.235,.19),joint*.83);
      }else if(surface<15.5||surface>21.5){
        float broad=cityNoise(uv14*.60);
        float compact=cityNoise(uv14*vec2(1.4,.48));
        float gravel=smoothstep(.72,.93,cityNoise(uv14*24.));
        float scuff=cityNoise(uv14*vec2(5.,1.3));
        lightColor*=.91+.22*grit+.18*fine+.29*(broad-.5)+.10*(scuff-.5)-.14*smoothstep(.51,.81,compact);
        lightColor+=vec3(.11,.087,.063)*gravel*near14;
      }else if(surface<16.5){
        float flow=sin(uv14.y*13.+uv14.x*4.-worldClock*2.7+grit*1.7);
        vec3 eye=normalize(hallEye-worldPos);
        float shine=pow(1.-abs(eye.y),2.);
        lightColor=mix(lightColor,vec3(.39,.42,.39),.09+shine*.33)+.014*flow+.016*grit;
        lightColor+=.094*smoothstep(.74,1.,flow)*weather;
      }else if(surface<17.5||(surface>20.5&&surface<21.5)){
        // Irregular, rounded cobbles, not the large square blocks of the old material.
        CITYP vec2 st=uv14*vec2(4.65,3.9);
        st+=vec2(cityNoise(uv14*2.7),cityNoise(uv14*3.1+vec2(4.,1.)))*.57;
        CITYP float row=floor(st.y);
        st.x+=row*.47+cityHash(vec2(row,3.))*1.12;
        CITYP vec2 cell=floor(st);
        float h=cityHash(cell);
        vec2 shift=vec2(cityHash(cell+7.)-.5,cityHash(cell+15.)-.5)*.11;
        vec2 f=abs(fract(st)-.5+shift);
        float edge=pow(pow(f.x,3.)+pow(f.y,3.),.33333)+.046*(grit+fine);
        float joint=smoothstep(.422,.51,edge);
        float bevel=smoothstep(.33,.44,edge)*(1.-joint);
        vec3 stone=lightColor*(.80+.35*h+.13*grit+.24*fine-.14*bevel);
        stone+=vec3(.060,.028,-.010)*(weather-.5);
        vec3 mortar=vec3(.28,.25,.22)*(.85+.25*weather);
        lightColor=mix(stone,mortar,joint*.78);
        float wet=smoothstep(.47,.78,cityNoise(uv14*.78));
        lightColor=mix(lightColor,lightColor*.77+vec3(.035,.047,.045),wet*.68);
      }else if(surface<18.5){
        // Laid roof tiles, weathered individually with fine overlap shadows.
        vec2 st=uv14*vec2(4.5,3.4);
        st.x+=floor(st.y)*.5;
        vec2 f=fract(st);
        float overlap=1.-smoothstep(.02,.13,f.y);
        float seam=1.-smoothstep(.01,.08,min(f.x,1.-f.x));
        float rib=sin(f.x*3.14159);
        lightColor*=.83+.24*cityHash(floor(st))+.10*rib-.20*overlap-.12*seam+.10*grit+.12*fine;
      }else{
        // Rough squared stone, staggered variable-width courses, recessed mortar.
        CITYP vec2 st=uv14*vec2(2.05,3.35);
        st+=vec2(cityNoise(uv14*2.1),cityNoise(uv14*2.6+7.))* .13;
        CITYP float row=floor(st.y);
        st.x+=row*.50+cityHash(vec2(row,3.4))*.45;
        CITYP vec2 cell=floor(st);
        vec2 f=abs(fract(st)-.5);
        float edge=max(f.x,f.y);
        float joint=smoothstep(.444,.497,edge+.028*grit);
        float block=cityHash(cell);
        float grain=cityNoise(uv14*19.)-.5;
        float lip=smoothstep(.34,.44,edge)*(1.-joint);
        float damp=(1.-smoothstep(.20,1.42+weather*.48,townPos.y))*smoothstep(.28,.65,cityNoise(uv14*.95));
        vec3 stone=lightColor*(.82+.30*block+.14*grit+.15*fine+.11*grain-.14*lip-.19*damp);
        stone+=vec3(.060,.023,-.026)*(weather-.5);
        lightColor=mix(stone,vec3(.31,.28,.24)*(.9+.16*weather),joint*.83);
      }
      if(surface>20.5){
        float rough=(cityNoise(uv14*1.25)-.5)*1.25+grit*.32;
        vec3 soil=vec3(.53,.43,.31)*(1.+.24*grit+.18*fine+.23*(weather-.5));
        lightColor=tracks18(lightColor,soil,uv14,rough,grit);
        // The last metres of paving disappear gradually beneath the travelled dirt.
        float north=smoothstep(10.,16.,uv14.y)*(1.-smoothstep(4.1,7.8,abs(uv14.x)));
        float south=(1.-smoothstep(-72.,-65.,uv14.y))*(1.-smoothstep(4.1,7.8,abs(uv14.x)));
        float side=smoothstep(53.,60.,abs(uv14.x))*(1.-smoothstep(4.1,7.8,abs(uv14.y+5.)));
        float verge=max(north,max(south,side));
        if(verge>.001)lightColor=mix(lightColor,landscape18(uv14,depth,hallQuality),verge);
      }
    }
    float nearDetail=(1.-smoothstep(20.,51.,depth))*detail;
    if(surface>.5 && surface<5.5 && nearDetail>.025){
      float grain=noise(uv*8.)-.5;
      float mottling=noise(uv*1.7)-.5;
      float finish=grain*.13+mottling*.27;
      if(surface>.5 && surface<2.5){
        vec2 mortarUv=uv*mix(vec2(1.16,1.56),vec2(2.15,3.8),step(1.5,surface));
        mortarUv.x+=mod(floor(mortarUv.y),2.)*.5;
        vec2 cell=fract(mortarUv);
        float edge=min(min(cell.x,1.-cell.x),min(cell.y,1.-cell.y));
        float joint=1.-smoothstep(.013,.052,edge+grain*.035);
        float block=hash(floor(mortarUv))-.5;
        float lip=smoothstep(.024,.068,cell.y)*(1.-smoothstep(.068,.106,cell.y));
        finish+=block*.25-joint*.25+lip*.14*(1.-joint);
        lightColor+=nearDetail*(1.-joint)*block*vec3(.088,.022,-.074);
      } else if(surface>2.5 && surface<3.5){
        finish+=.07*sin(uv.x*33.+noise(uv*2.7)*3.)+.11*mottling;
      } else if(surface>3.5 && surface<4.5){
        finish+=.10*sin(uv.y*13.+noise(uv*1.2)*5.)+.17*mottling;
      } else if(surface>4.5 && surface<5.5){
        finish+=.26*(noise(uv*.49)-.5)+.14*(noise(uv*.15)-.5);
      }
      vec3 fleck=surface>4.5?vec3(.082,.037,-.066):vec3(.065,.015,-.047);
      lightColor+=fleck*mottling*nearDetail;
      lightColor*=1.+finish*nearDetail;
    }
    if(outdoorDetail>.01 && surface>.5 && surface<5.5){
      float broad=noise(uv*.78);
      float grain=noise(uv*5.2);
      if(surface>4.5){
        if(worldLook<1.5){
          float frost=smoothstep(.50,.79,broad*.64+grain*.36);
          float summer=smoothstep(41.43,90.57,worldPos.x);
          lightColor+=outdoorDetail*mix((frost*.118-.031)*vec3(.72,.89,1.),vec3(.052,.048,.014)*(broad+grain*.36-.68),summer);
        } else {
          vec3 earth=worldLook<2.5?vec3(.087,.043,.018):
            worldLook<3.5?vec3(.047,.065,.028):vec3(.068,.056,.038);
          lightColor+=outdoorDetail*earth*(broad*1.6-.81+grain*.39);
        }
      } else if(surface<2.5){
        float mineral=smoothstep(.43,.88,broad*.74+grain*.26);
        vec3 deposit=worldLook<2.5?vec3(.14,.125,.11):vec3(.12,.083,.061);
        lightColor+=outdoorDetail*deposit*(mineral-.31);
      } else {
        float patina=noise(vec2(uv.x*2.5,uv.y*.76));
        lightColor*=1.+outdoorDetail*((patina-.5)*.24+(grain-.5)*.085);
      }
    }
    if(hallQuality>2.5){
      // Extra-scale physical surface relief. Use world coordinates so details never slide with the camera.
      CITYP vec2 tex=n.y>.58?townPos.xz:(n.x>n.z?townPos.zy:townPos.xy);
      float close=1.-smoothstep(11.,45.,depth);
      float macro=cityNoise(tex*2.8);
      float medium=cityNoise(tex*13.4);
      float micro=cityNoise(tex*43.8);
      float finest=cityNoise(tex*97.0);
      float fineFade=1.-smoothstep(3.,16.,depth);
      float materialGrain=(medium-.5)*.11+(micro-.5)*.16*close+(finest-.5)*.105*fineFade;
      float relief=(cityNoise(tex*15.0+vec2(.09,.04))-cityNoise(tex*15.0-vec2(.09,.04)))*.21;
      float natural=smoothstep(.40,.81,macro);
      if(surface>=.5) {
        float grit=smoothstep(.65,.92,micro);
        float finish=surface>8.5&&surface<10.5?.38:surface>35.5&&surface<36.5?.72:1.;
        lightColor*=1.+finish*close*(materialGrain+relief+.040*(natural-.5));
        lightColor+=close*grit*vec3(.032,.026,.018)*fineFade;
        if(surface>11.5&&surface<13.5){
          CITYP vec2 wood=surface<12.5?tex:tex.yx;
          float woodFibre=cityNoise(wood*vec2(80.,4.));
          lightColor*=1.+close*(woodFibre-.5)*.13;
        }
        if(surface>30.5&&surface<31.5){
          // Thatch: on vertical gables use projected wall coordinates, not only the horizontal position.
          float straw=cityNoise(tex*vec2(74.,7.));
          lightColor*=1.+close*(straw-.5)*.20;
        }
        if(surface>8.5&&surface<10.5){
          float polish=pow(max(0.,dot(normalize(hallEye-townPos),normalize(vec3(-.4,.85,.31)))),9.);
          lightColor+=close*polish*vec3(.032,.024,.016);
        }
      } else {
        // Plain cloth, wood, pottery and character props receive a restrained fine material finish.
        float weave=cityNoise(tex*vec2(58.,36.));
        lightColor*=1.+close*((medium-.5)*.065+(weave-.5)*.10*fineFade);
      }
      // Directional bounce light and stronger normal response, without changing scene colors or markers.
      float sunFacing=abs(dot(normalize(surfaceNormal+vec3(.00001)),normalize(vec3(-.62,.68,.39))));
      float bounce=.93+.12*sunFacing;
      lightColor*=mix(1.,bounce,hallLight>.5?.40:.8);
    }
    if(hallLight>.5){
      float torch=1.-smoothstep(.6,8.5,length(vec3(abs(worldPos.x)-8.3,worldPos.y-1.6,abs(worldPos.z)-10.7)));
      float flicker=.88+.08*sin(hallClock*7.+worldPos.x)+.04*sin(hallClock*11.);
      lightColor*=mix(vec3(.82,.83,.94),vec3(1.34,1.14,.91),torch*flicker);
      lightColor+=torch*flicker*vec3(.093,.048,.014);
      vec2 portalLine=vec2(abs(worldPos.x),abs(worldPos.z));
      float blue=1.-smoothstep(1.,8.5,distance(portalLine,vec2(17.,7.)));
      float violet=1.-smoothstep(1.,7.5,distance(portalLine,vec2(5.,17.)));
      float floorGlow=1.-smoothstep(.1,5.5,worldPos.y);
      lightColor+=floorGlow*(blue*vec3(.018,.052,.075)+violet*vec3(.060,.024,.052));
      if(hallQuality>.5){
        // Active portals illuminate nearby stone with their own colors.
        for(int i=0;i<4;i++){
          vec2 offset=worldPos.xz-portalPosition[i];
          float spill=1.-smoothstep(.4,7.5,length(offset));
          lightColor+=spill*spill*floorGlow*portalColor[i]*(.23+.03*sin(hallClock*1.8+float(i)));
        }
        if(surface>8.5 && surface<9.5){
          vec2 tile=fract(worldPos.xz*.5);
          float seam=min(min(tile.x,1.-tile.x),min(tile.y,1.-tile.y));
          lightColor*=mix(.67,1.,smoothstep(.005,.023,seam));
        }
      }
      if(hallQuality>1.5 && depth<45.){
        float fade=1.-smoothstep(20.,45.,depth);
        vec3 viewDir=normalize(hallEye-worldPos);
        if(surface>8.5 && surface<9.5){
          float vein=sin(uv.x*2.9+uv.y*1.4+5.4*noise(uv*.74));
          float marble=smoothstep(.72,.99,vein)*(.55+.45*noise(uv*1.6));
          float relief=noise(uv*4.4)-.5;
          lightColor+=fade*(vec3(.15,.115,.084)*marble+relief*.095);
          // Broad floor highlights from reflected torch and portal light directions.
          vec3 reflected=vec3(-viewDir.x,viewDir.y,-viewDir.z);
          vec3 torchDir=normalize(vec3(sign(worldPos.x)*8.3,1.56,sign(worldPos.z)*10.7)-worldPos);
          float gleam=pow(max(0.,dot(reflected,torchDir)),32.)*torch*flicker;
          lightColor+=fade*gleam*vec3(.36,.20,.083);
          for(int i=0;i<4;i++){
            vec3 portalDir=vec3(portalPosition[i].x-worldPos.x,2.4,portalPosition[i].y-worldPos.z);
            float highlight=pow(max(0.,dot(reflected,normalize(portalDir))),20.);
            float reach=1.-smoothstep(3.,16.,length(portalDir));
            lightColor+=fade*reach*highlight*portalColor[i]*.32;
          }
        }
        if(surface>9.5 && surface<10.5){
          float grazing=pow(1.-clamp(abs(dot(surfaceNormal,viewDir)),0.,1.),2.);
          lightColor+=fade*vec3(.25,.15,.062)*(grazing+.25*torch*flicker);
        }
      }
    } else if(caveLight>0.){
      float glow=1.-smoothstep(.25,10.,distance(worldPos,vec3(4.,.9,3.)));
      lightColor*=vec3(.69,.63,.64)+glow*caveLight*vec3(.72,.40,.16);
      if(outdoorDetail>.01){
        vec3 flame=vec3(4.,.9,3.)-worldPos;
        float facing=abs(dot(surfaceNormal,normalize(flame+vec3(.001))));
        lightColor+=outdoorDetail*glow*glow*caveLight*facing*vec3(.33,.145,.045);
        float pool=1.-smoothstep(.2,8.5,length(flame));
        float ember=.94+.055*sin(worldClock*8.)+.032*sin(worldClock*17.);
        lightColor+=pool*pool*ember*(.38+.62*facing)*vec3(.42,.177,.04);
        lightColor*=.84+.16*smoothstep(.04,1.3,worldPos.y)+.16*pool;
      }
    } else {
      float facing=abs(dot(surfaceNormal,vec3(-.62,.68,.39)));
      float sunlight=.84+.26*facing;
      lightColor*=mix(vec3(.86,.95,1.05),sunTint,.28+.60*facing)*sunlight;
      float luminance=dot(lightColor,vec3(.2126,.7152,.0722));
      lightColor=clamp(mix(vec3(luminance),lightColor,1.14),0.,1.);
    }
  }
  if(color.a>.98 && surface>=0.){
    float l=dot(lightColor,vec3(.2126,.7152,.0722));
    float warmth=smoothstep(.15,.83,l);
    vec3 split=mix(vec3(-.018,.001,.038),vec3(.034,.009,-.019),warmth);
    lightColor=clamp(mix(vec3(l),lightColor,1.085)+split*4.*l*max(0.,1.-l),0.,1.);
  }
  if(wildMist>.001){
    float bank=1.-smoothstep(.3,5.8,worldPos.y+1.26*sin(worldPos.x*.19+worldPos.z*.06+worldClock*.24));
    lightColor=mix(lightColor,vec3(.81,.86,.87),wildMist*bank*smoothstep(6.,48.,depth));
  }
  gl_FragColor=vec4(mix(lightColor,fog,smoothstep(farPlane*.28,farPlane,depth)*.90),color.a);
}`;

function paintSky() {
  const palette = sceneGraphics();
  const sky = g.createLinearGradient(0,0,0,H*.58);
  palette.sky.forEach((color,index)=>sky.addColorStop(index*.5,color));
  if(!examMode&&palette.sky.length===3){
    const tones=palette.sky;
    sky.addColorStop(.24,villageColor(tones[0],tones[1],.36));
    const haze=hall||castleInside||cave||discoveryInside?'#e59261':typeof egypt!=='undefined'&&egypt?'#ffcd83':roman?'#ffbd91':stone?villageColor('#c1dcf3','#ffe595',villageWarmth(px)):medieval?'#efb89c':'#f4c4a4';
    sky.addColorStop(.81,villageColor(villageColor(tones[1],tones[2],.54),haze,.24));
  }
  g.fillStyle=sky;
  g.fillRect(0,0,W,H);
  if(hall||cave||castleInside||discoveryInside) return;
  if(examMode){trailSky();return}
  if(roman&&kBlend()){g.save();g.globalAlpha=kBlend();const skyK=g.createLinearGradient(0,0,0,H*.68);skyK.addColorStop(0,"#515f6b");skyK.addColorStop(.58,"#a3b0b3");skyK.addColorStop(1,"#a3b0b3");g.fillStyle=skyK;g.fillRect(0,0,W,H);g.restore();if(kBlend()>=1)return}g.save();if(roman)g.globalAlpha=1-kBlend();const sunX=W*(.72+Math.sin(-yaw)*.27), sunY=H*.16;
  const aura=g.createRadialGradient(sunX,sunY,2,sunX,sunY,Math.max(14,W*.26));
  const glow=stone?villageWarmth(px):1;
  aura.addColorStop(0,villageColor('#e5efff','#fff2c9',glow)+'b0');
  aura.addColorStop(.24,villageColor('#cbdff5','#ffe0a6',glow)+'48');
  aura.addColorStop(1,villageColor('#cbdff5','#ffe0a6',glow)+'00');
  g.fillStyle=aura;
  g.fillRect(0,0,W,H*.6);
  // Wide, overlapping cloud patches retain a clear view of the horizon.
  for(let i=0;i<5;i++){
    const x=W*(.5+.57*Math.sin(i*2.39-yaw*.52));
    const y=H*(.09+(i%3)*.068);
    const radius=W*(.095+(i%2)*.047);
    g.save();
    g.translate(x,y);
    g.scale(1,.24);
    const cloud=g.createRadialGradient(0,0,0,0,0,radius);
    cloud.addColorStop(0,'#fff6e064');
    cloud.addColorStop(.52,'#fff7e33c');
    cloud.addColorStop(1,'#fff7e300');
    g.fillStyle=cloud;
    g.fillRect(-radius,-radius,2*radius,2*radius);
    g.restore();
  }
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
    g.fillStyle=palette.ridges[bank];
    g.fill();
  }
  g.fillStyle=palette.floor;
  g.fillRect(0,H*.49,W,H);g.restore();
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
