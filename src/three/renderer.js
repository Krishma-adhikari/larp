import {mesh,kinds} from './geometry.js'

const vertex=`#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 ax;
layout(location=3) in vec3 ay;
layout(location=4) in vec3 az;
layout(location=5) in vec3 origin;
layout(location=6) in vec4 material;
uniform vec2 size;
out vec3 N;
out vec4 paint;
out vec3 local;
void main(){
  vec3 p=mat3(ax,ay,az)*pos+origin;
  float w=1.-p.z/(size.y*4.);
  gl_Position=vec4(p.xy*2./size,-p.z/size.y,w);
  N=normalize(mat3(ax/dot(ax,ax),ay/dot(ay,ay),az/dot(az,az))*normal);
  paint=material;
  local=pos;
}`
const fragment=`#version 300 es
precision highp float;
in vec3 N;
in vec4 paint;
in vec3 local;
uniform vec3 lightTint;
out vec4 color;
void main(){
  if(paint.a<0.){
    color=vec4(paint.rgb,-paint.a*pow(abs(local.z),4.));
    return;
  }
  vec3 n=normalize(N);
  vec3 key=normalize(vec3(-.55,.72,.8));
  float diffuse=dot(key,n);
  float edge=pow(1.-clamp(n.z,0.,1.),3.);
  float shine=pow(max(dot(normalize(key+vec3(0,0,1)),n),0.),32.);
  vec3 ambient=mix(vec3(.56,.48,.56),vec3(.76,.73,.81),n.y*.5+.5);
  vec3 radiance=paint.rgb*(ambient+.44*smoothstep(-.38,.9,diffuse)*lightTint);
  radiance+=lightTint*(paint.a*shine+.14*edge*max(.0,n.y+n.x*.55));
  color=vec4(radiance,1.);
}`

export function makeRenderer(gl){
  const program=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,src)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const size=gl.getUniformLocation(program,'size'),tint=gl.getUniformLocation(program,'lightTint')
  const buffers=[],shapes={}
  function buffer(target,data){
    const obj=gl.createBuffer()
    buffers.push(obj)
    gl.bindBuffer(target,obj)
    gl.bufferData(target,data,gl.STATIC_DRAW)
    return obj
  }
  for(const kind of kinds){
    const {vertices,indices}=mesh(kind)
    const vao=gl.createVertexArray()
    gl.bindVertexArray(vao)
    buffer(gl.ELEMENT_ARRAY_BUFFER,indices)
    buffer(gl.ARRAY_BUFFER,vertices)
    for(let i=0;i<2;i++){
      gl.enableVertexAttribArray(i)
      gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)
    }
    const stream=buffer(gl.ARRAY_BUFFER,0)
    for(let i=0;i<5;i++){
      gl.enableVertexAttribArray(i+2)
      gl.vertexAttribPointer(i+2,i===4?4:3,gl.FLOAT,false,64,i*12)
      gl.vertexAttribDivisor(i+2,1)
    }
    shapes[kind]={vao,stream,count:indices.length}
  }
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
  return {
    draw(groups,width,height,light){
      gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)
      gl.uniform2f(size,width,height)
      gl.uniform3fv(tint,light)
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      for(const k of kinds){
        const values=groups[k]
        if(!values.length)continue
        const {vao,stream,count}=shapes[k]
        gl.bindVertexArray(vao)
        gl.bindBuffer(gl.ARRAY_BUFFER,stream)
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(values),gl.DYNAMIC_DRAW)
        gl.depthMask(k!=='shadow')
        gl.drawElementsInstanced(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0,values.length/16)
      }
      gl.depthMask(true)
    },
    dispose(){
      for(const obj of buffers)gl.deleteBuffer(obj)
      for(const shape of Object.values(shapes))gl.deleteVertexArray(shape.vao)
      gl.deleteProgram(program)
    }
  }
}
