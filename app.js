function processing(){let baseNumber = document.getElementById('input').value;
  baseNumber = Number(baseNumber);
  let lastNumber = document.getElementById('lastNumber').value;
  lastNumber = Number(lastNumber);
  
  let output = []
  for(let i = baseNumber;i<= lastNumber;i++){output.push(i)}
  let result = document.getElementById('resul');
  
  
   result.innerHTML = `[${output.join(', ')}]`;
}