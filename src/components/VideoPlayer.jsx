import React, { useRef } from 'react'

const VideoPlayer = () => {

    const videoRef=useRef(null);
    
    function handlePlay(){
        videoRef.current.play();
    }
    function handlePause(){
        videoRef.current.pause();
    }
    function handleRewind(){
        videoRef.current.currentTime-=5;
    }
    function handleForward(){
        videoRef.current.currentTime+=5;
    }
    const handleFullscreen = () => {
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) { 
      videoRef.current.webkitRequestFullscreen();
    } else if (videoRef.current.msRequestFullscreen) { 
      videoRef.current.msRequestFullscreen();
    }
  };


  return (
    <div style={{textAlign: 'center', marginTop: '20px'}}>
        <video
        ref={videoRef}
        width="640"
        controls={false}
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      />
        <div style={{gap:"10px"}}>
            <button style={{marginLeft:"10px"}} onClick={handlePlay}>Play</button>
            <button onClick={handlePause}>Pause</button>
            <button onClick={handleRewind} >Rewind</button>
            <button onClick={handleForward} >Forward</button>
            <button onClick={handleFullscreen} >Fullscreen</button>
        </div>
    </div>
  )
}

export default VideoPlayer