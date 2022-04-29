export const setDocumentTitle = function (title) {
  document.title = title
  const ua = navigator.userAgent
  // eslint-disable-next-line
  const regex = /\bMicroMessenger\/([\d\.]+)/
  if (regex.test(ua) && /ip(hone|od|ad)/i.test(ua)) {
    const i = document.createElement('iframe')
    i.src = '/favicon.ico'
    i.style.display = 'none'
    i.onload = function () {
      setTimeout(function () {
        i.remove()
      }, 9)
    }
    document.body.appendChild(i)
  }
}

var getLocalSettings = () => {
  let serverConfigJson = localStorage.getItem('serverConfig')
  if (serverConfigJson) {
    return JSON.parse(serverConfigJson)
  }
  else {
    return null
  }
}

export const domTitle = localStorage.getItem('serverConfig') ? getLocalSettings().projectName : "MyAuth"
