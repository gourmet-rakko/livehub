import './style.css'

// 仮のイベントデータ
const event = {
  artist: "Official髭男dism",
  time: "18:30 開演"
}

document.querySelector('#app').innerHTML = `
  <div class="container">
    <h1>🎵 ライブ情報</h1>

    <h2>今日のイベント</h2>

    <div class="card">
      <p class="artist" id="artist">読み込み中...</p>
      <p class="time" id="time">--:--</p>
    </div>

    <button id="reload">
      更新
    </button>
  </div>
`

// ボタンを取得
const button = document.querySelector("#reload")

// ボタンが押されたら…
button.addEventListener("click", () => {

  document.querySelector("#artist").textContent = event.artist

  document.querySelector("#time").textContent = event.time

})
