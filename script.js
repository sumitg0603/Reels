const reels = [
  {
    userName: "john_doe",
    isFollow: true,
    userImage:
      "https://images.unsplash.com/photo-1761792363126-9355048c908c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2025/10/04/307864_tiny.mp4",
    isLike: false,
    likeCount: 120,
    shareCount: 15,
    commentCount: 32,
  },
  {
    userName: "emma_watson",
    isFollow: false,
    userImage:
      "https://images.unsplash.com/photo-1760137658025-4662275104e9?q=80&w=750&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2025/08/18/298103_tiny.mp4",
    isLike: true,
    likeCount: 450,
    shareCount: 42,
    commentCount: 87,
  },
  {
    userName: "alex_smith",
    isFollow: true,
    userImage:
      "https://images.unsplash.com/photo-1761839258657-457dda39b5cc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2025/01/10/251873_tiny.mp4",
    isLike: false,
    likeCount: 89,
    shareCount: 10,
    commentCount: 21,
  },
  {
    userName: "sophia_lee",
    isFollow: true,
    userImage:
      "https://plus.unsplash.com/premium_photo-1681966162682-362b2801fd4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2025/08/12/296958_tiny.mp4",
    isLike: true,
    likeCount: 230,
    shareCount: 18,
    commentCount: 54,
  },
  {
    userName: "michael_king",
    isFollow: false,
    userImage:
      "https://plus.unsplash.com/premium_photo-1681911549135-7269448c57ce?q=80&w=1158&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2024/05/31/214669_tiny.mp4",
    isLike: false,
    likeCount: 56,
    shareCount: 5,
    commentCount: 12,
  },
  {
    userName: "olivia_rose",
    isFollow: true,
    userImage:
      "https://images.unsplash.com/photo-1762770647310-66f492eb832f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo:
      "https://cdn.pixabay.com/video/2024/02/16/200741-913810329_tiny.mp4",
    isLike: true,
    likeCount: 670,
    shareCount: 52,
    commentCount: 140,
  },
  {
    userName: "liam_parker",
    isFollow: false,
    userImage:
      "https://images.unsplash.com/photo-1763328728510-064ea03a1f8a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2025/02/17/258799_large.mp4",
    isLike: false,
    likeCount: 102,
    shareCount: 9,
    commentCount: 27,
  },
  {
    userName: "ava_morgan",
    isFollow: true,
    userImage:
      "https://images.unsplash.com/photo-1761839257647-df30867afd54?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2024/05/18/212404_tiny.mp4",
    isLike: true,
    likeCount: 320,
    shareCount: 25,
    commentCount: 63,
  },
  {
    userName: "noah_bennett",
    isFollow: false,
    userImage:
      "https://plus.unsplash.com/premium_photo-1763265290072-6e127ae83e46?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2025/09/06/302098_tiny.mp4",
    isLike: false,
    likeCount: 78,
    shareCount: 7,
    commentCount: 19,
  },
  {
    userName: "mia_clark",
    isFollow: true,
    userImage:
      "https://images.unsplash.com/photo-1763328719057-ff6b03c816d0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortVideo: "https://cdn.pixabay.com/video/2025/05/01/276047_tiny.mp4",
    isLike: true,
    likeCount: 540,
    shareCount: 40,
    commentCount: 110,
  },
];
const allreel = document.querySelector(".reels");

function allreels() {
  let allreels = "";
  reels.forEach((reel, id) => {
    allreels =
      allreels +
      `  <div class="reel">
        
        <video autoplay loop muted src="${reel.shortVideo}"></video>
        <div class="bottom-box">
          <div class="user">
            <img src="${reel.userImage}" alt="" srcset="" />
            <h3>${reel.userName}</h3>
            <button class="follow" id=${id}>
            ${reel.isFollow ? "Unfollow" : "Follow"}</button>
          </div>
          <h3>A New Post</h3>
        </div>
        <div class="right">
          <div class="like icons" id=${id} >
           ${
             reel.isLike
               ? `<i class="ri-heart-3-fill"></i> `
               : `<i class="ri-heart-3-line"></i>`
           }
           
            <h4>${reel.likeCount}</h4>
          </div>
          <div class="comment icons">
            <i class="ri-chat-3-line"></i>
            <h4>${reel.commentCount}</h4>
          </div>
          <div class="share icons">
            <i class="ri-share-forward-line"></i>
            <h4>${reel.shareCount}</h4>
          </div>
          <div class="menu icons">
            <i class="ri-more-2-line"></i>
          </div>
        </div>
      </div>`;
  });
  document.querySelector(".reels").innerHTML = allreels;
}
allreels();

allreel.addEventListener("click", (reel) => {

  console.log(reel.target.className)
  if (reel.target.className === "like icons") {
    if (reels[reel.target.id].isLike) {
      reels[reel.target.id].isLike = false;
      reels[reel.target.id].likeCount--;
      allreels();
    } else {
      reels[reel.target.id].likeCount++;
      reels[reel.target.id].isLike = true;
      allreels();
    }
  }

  if (reel.target.className === "follow") {
    if (reels[reel.target.id].isFollow) {
      reels[reel.target.id].isFollow = false;
       allreels();
    }else{
      reels[reel.target.id].isFollow = true;
       allreels();
    }
  }
});
