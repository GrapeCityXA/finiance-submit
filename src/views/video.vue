<template>
  <div class="video-page">
    <video
      class="video-player"
      autoplay
      controls
      src="https://videos.grapecity.com.cn/SpreadJS/online/demos/data-fill-sample-introduction.mp4"
    ></video>
  </div>
</template>

<style>
.video-page {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
  background-color: #0d0d12;
}

.video-player {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100vh;
  object-fit: contain;
}
</style>
