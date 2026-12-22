import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createBatch,root,kinds,mesh} from '../src/three/geometry.js'
import {figure} from '../src/three/cast.js'
import {setPiece} from '../src/three/sets.js'
import {SCENES} from '../src/game/storyData.js'

test('All mesh indices address valid vertices and normals',()=>{
  for(const kind of kinds){
    const {vertices,indices}=mesh(kind)
    assert.ok(vertices.every(Number.isFinite))
    assert.equal(vertices.length%6,0)
    assert.ok(indices.every(i=>i<vertices.length/6))
    assert.equal(indices.length%3,0)
  }
})
test('All cast members, poses and scene props yield complete instance buffers',()=>{
  const batch=createBatch()
  for(const scene of Object.values(SCENES)){
    for(const line of scene.lines){
      for(const step of [-1,0,1]){
        const pose={time:1.42,step,lift:-step,blink:step===0?1:0,expression:line.yuktaExpr,focus:1,look:.1}
        batch.reset()
        figure(batch,root(0,0,0,90,.4),scene.yukta.outfit,pose)
        if(scene.companion)figure(batch,root(200,0,0,90,-.3),scene.companion.id,pose)
        setPiece(batch,root(-340,0,0,100),scene.env,1.42)
        assert.ok(batch.groups.ball.length>30*16)
        for(const buffer of Object.values(batch.groups)){
          assert.equal(buffer.length%16,0)
          assert.ok(buffer.every(Number.isFinite))
        }
      }
    }
  }
})
