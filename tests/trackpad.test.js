import test from 'node:test'
import assert from 'node:assert/strict'
import { trackpadSwipe } from '../src/trackpad.js'

const stroke = [4, 11, 23, 39, 29, 17, 10, 6, 3, 1]
const back = stroke.map(x => -x)

function replay(strokes, gap = 12) {
  const input = trackpadSwipe()
  const turns = []
  let time = 0
  for (const samples of strokes) {
    for (const dx of samples) {
      const step = input.move(dx, time)
      if (step) turns.push(step)
      time += 12
    }
    time += gap - 12
  }
  return turns
}

test('consecutive swipes in each direction including overlapping momentum', () => {
  for (const gap of [8, 20, 61, 85, 105, 161, 300]) {
    assert.deepEqual(replay([stroke, stroke, stroke, back, back, back], gap), [1, 1, 1, -1, -1, -1])
  }
})

test('one long decaying flick, even with a stray large delta', () => {
  const flick = [4, 11, 32, 60, 73, 52, 40, 39, 36, 31, 27, 24, 19, 15, 11, 6, 4, 2, 1]
  for (const tail of [[1, 54, 3, 2, 1], [12, 36, 1, 1], [-2, -3, 2, 1], [8, 6, 4, 3, 2, 1]]) {
    assert.deepEqual(replay([flick, tail]), [1])
  }
})

test('distinct short swipes without momentum can each turn a page', () => {
  for (const gap of [75, 100, 150]) {
    assert.deepEqual(replay([[30, 35], [30, 35], [30, 35]], gap), [1, 1, 1])
  }
})

test('a delayed event during the rise or fall of one stroke is not another swipe', () => {
  assert.deepEqual(replay([[5, 14, 26], [39, 22, 11, 5, 2, 1]], 64), [1])
  assert.deepEqual(replay([[5, 14, 26, 39], [22, 11, 5, 2, 1]], 275), [1])
  assert.deepEqual(replay([[4, 12, 25, 48], [73, 88, 71, 64]], 142), [1])
  assert.deepEqual(replay([[4, 12, 25, 48, 73, 88, 71, 64], [57, 53, 43, 37, 31]], 53), [1])
})

test('slow tail remains inert, renewed push and reversal both work immediately', () => {
  const first = [4, 16, 29, 41, 30, 20, 15]
  assert.deepEqual(replay([first, [11, 9, 8, 7, 6, 4, 3, 2, 1]], 110), [1])
  assert.deepEqual(replay([first, [8, 14, 28, 40, 26, 7, 2]], 70), [1, 1])
  assert.deepEqual(replay([[88, -78, 92]]), [1, -1, 1])
})

test('small lateral motion gives feedback without changing the selected project', () => {
  const input = trackpadSwipe()
  assert.equal(input.move(14, 0), 0)
  assert.equal(input.distance, 14)
  assert.equal(input.move(20, 230), 0)
  assert.equal(input.distance, 20)
  input.reset()
  assert.equal(input.distance, 0)
})
