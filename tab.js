const tday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const tmonth = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * Get the current system date and time and update the associated display element.
 */
function GetClock() {

  // get the current date time from the system and load it into a variable d
  const d = new Date()

  // use the date functions to get each part
  const nday = d.getDay()
  const nmonth = d.getMonth()
  const ndate = d.getDate()
  const nyear = d.getFullYear()
  let nhour = d.getHours()
  let nmin = d.getMinutes()

  let ampm // variable that will be assigned either AM or PM

  if (nhour === 0) { ampm = ' AM'; nhour = 12 }
  else if (nhour < 12) { ampm = ' AM' }
  else if (nhour === 12) { ampm = ' PM' }
  else if (nhour > 12) { ampm = ' PM'; nhour -= 12 }  // subtract 12 for after noon hours

  if (nmin < 10) nmin = '0' + nmin  // add a leading zero to minutes when less than 10

  // find the html element with an id = "clockbox"
  // and set the inner HTML content to a nice date display
  document.getElementById('clockbox').innerHTML = '' + tday[nday] +
    ' ' + tmonth[nmonth] + ' ' + ndate + '  ' + nhour + ':' + nmin + ampm + ''
}
/**
 * Calculate a greeting and update the associated display element.
 */
function GetGreeting() {
  const d = new Date()
  const nhour = d.getHours()
  var t = 'Good evening'
  if (nhour < 12) { t = 'Good morning' }
  else if (nhour < 17) { t = 'Good afternoon' }
  document.getElementById('greeting').innerHTML = t + ', Bearcat!'
}

/** 
 * Set the window onload event handler to be a function 
 * that gets the clock and the greeting. Use built-in 
 * window.setInterval to call each function every 1000 milliseconds (1 sec).  
 */
window.onload = function () {
  UpdateBackgroundImage('https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1')
  GetClock()
  setInterval(GetClock, 1000)
  GetGreeting()
  setInterval(GetGreeting, 1000)
}

/**
 * Update background image with Bing Image of the Day
 * @param {String} url 
 * @return {Object} response
 */
function UpdateBackgroundImage(url) {
  let xmlhttp = new window.XMLHttpRequest()

  xmlhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) { // when done & successful
      console.log('Response received: ' + this.responseText)
      var imageURL = ExtractImageURL(JSON.parse(this.responseText));
      console.log('Image url: ' + imageURL)
      SetBackgroundImage(imageURL)
    }
  };
  xmlhttp.open("GET", url, true)  // define the request as a get, to this url, asynchronous
  xmlhttp.send()                 // actually send request to server
}

/**
 * Extract first image URL from Bing response JSON.
 * @param {Object} response
 * @return {String} imageURL 
 */
function ExtractImageURL(response) {
  var suffix = response.images[0].url
  return 'http://bing.com/' + suffix
}

/**
 * Set background image to imageURL
 * @param {String} imageURL 
 */
function SetBackgroundImage(imageURL) {
  document.getElementById("background").style.backgroundImage = 'url("' + imageURL + '"'
}