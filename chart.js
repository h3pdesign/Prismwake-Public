const examples = [
  ['First downloads', [106, 175, 139, 195, 234, 185, 250]],
  ['Sales', [78, 60, 110, 82, 125, 162, 150]],
  ['Proceeds', [58, 45, 80, 63, 94, 121, 113]]
]
const buttons = document.querySelectorAll('button')
function draw(i) {
  const [name, values] = examples[i]
  const total = (i ? '$' : '') + values.reduce((a,b)=>a+b).toLocaleString('en-US')
  document.querySelector('figcaption').firstChild.textContent = name + ' '
  document.querySelector('#total').textContent = total
  document.querySelector('#caption').textContent = 'Interactive example · Fictional data'
  const points = values.map((n,j)=>[12+56*j,156-132*n/Math.max(...values)])
  let path = 'M'+points[0]
  points.slice(1).forEach(([x,y],j)=>{ path += ' C'+[x-28,points[j][1],x-28,y,x,y] })
  document.querySelector('#curve').setAttribute('d',path)
  document.querySelector('#fill').setAttribute('d',path+' L348 160 H12 Z')
  document.querySelector('#dots').innerHTML = points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="white"/>').join('')
  document.querySelector('svg').setAttribute('aria-label',name+' from Monday to Sunday, '+values.join(', ')+'. Total '+total)
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
buttons.forEach((b,i)=>b.addEventListener('click',()=>draw(i)))
draw(0)
