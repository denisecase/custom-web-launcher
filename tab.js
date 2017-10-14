const tday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const tmonth = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']


function GetClock() {
  const d = new Date()
  const nday = d.getDay()
  const nmonth = d.getMonth()
  const ndate = d.getDate()
  const nyear = d.getFullYear()
  let nhour = d.getHours()
  let nmin = d.getMinutes()
  let ap
  if (nhour === 0) { ap = ' AM'; nhour = 12 } else if (nhour < 12) { ap = ' AM' } else if (nhour === 12) { ap = ' PM' } else if (nhour > 12) { ap = ' PM'; nhour -= 12 }

  if (nmin <= 9) nmin = '0' + nmin

  document.getElementById('clockbox').innerHTML = '' + tday[nday] + ' ' + tmonth[nmonth] + ' ' + ndate + '  ' + nhour + ':' + nmin + ap + ''
}

function GetGreeting() {
  const d = new Date()
  const nhour = d.getHours()
  var t = 'Good evening'
  if (nhour < 12) { t = 'Good morning' } else if (nhour < 17) { t = 'Good afternoon' }

  document.getElementById('greeting').innerHTML = t + ', Bearcat!'
}

window.onload = function () {

  GetClock()
  setInterval(GetClock, 1000)

  GetGreeting()
  setInterval(GetGreeting, 1000)

}
