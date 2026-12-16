const Camera={stream:null,
async start(video){if(!navigator.mediaDevices?.getUserMedia)throw new Error("unsupported");this.stop();this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1920}},audio:false});video.srcObject=this.stream;await video.play()},
stop(){this.stream?.getTracks().forEach(t=>t.stop());this.stream=null},
toCanvas(src){const w=src.videoWidth||src.width,h=src.videoHeight||src.height,k=Math.min(1,1600/w),c=document.createElement("canvas");c.width=w*k;c.height=h*k;c.getContext("2d").drawImage(src,0,0,c.width,c.height);return c}
};
