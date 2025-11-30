const reels = [
  {
    id: 1,
    video: "./reels/video1.mp4",
    profile:
      "https://yt3.ggpht.com/o3d6zCVHaaheHbpO4m3cQJfZgo5Q75LGbSkYxaF3Or02GYgKHXmAvbzRebrOo53BVGtxkqs1=s48-c-k-c0x00ffffff-no-rj",
    username: "AkkiTalkss",
    isFollowing: true,
    caption: "Kabhi kisi ke wingman bane ho?",
    isLiked: false,
    likeCount: 127000,
    commentCount: 204,
    shareCount: 120,
    isMuted: true,
  },
  {
    id: 2,
    video: "./reels/video2.mp4",
    profile:
      "https://yt3.ggpht.com/U_MyXuN0wLO7V8izDMdyWkshweE-no-AGb4qK9pfbF3hkWmxmG2JBfurkDQp-tpV05mmDFla=s48-c-k-c0x00ffffff-no-rj",
    username: "StevenHe",
    isFollowing: true,
    caption: "These bike pedals are ✨interesting✨",
    isLiked: true,
    likeCount: 524507,
    commentCount: 340,
    shareCount: 890,
    isMuted: true,
  },
  {
    id: 3,
    video: "./reels/video3.mp4",
    profile:
      "https://yt3.ggpht.com/0ArOYBV1x57hmwvAfyrfamntIIzFBfPMpMhnD-sVdoNOqnDl1IcyMpALanbeCR9QHQPBPHlqZoo=s48-c-k-c0x00ffffff-no-rj",
    username: "itsxolu",
    isFollowing: true,
    caption: "Who do you think had more Aura?",
    isLiked: true,
    likeCount: 45300,
    commentCount: 890,
    shareCount: 5600,
    isMuted: true,
  },
  {
    id: 4,
    video: "./reels/video4.mp4",
    profile:
      "https://yt3.ggpht.com/ytc/AIdro_noMJOCQm0i-xGIXqiEQgClohUICdI8B1G2AokLa4_eAB4=s48-c-k-c0x00ffffff-no-rj",
    username: "zephyrlearn",
    isFollowing: false,
    caption: "POV: Entering the wrong IT company.",
    isLiked: false,
    likeCount: 8200,
    commentCount: 156,
    shareCount: 420,
    isMuted: true,
  },
  {
    id: 5,
    video: "./reels/video5.mp4",
    profile:
      "https://yt3.ggpht.com/ytc/AIdro_nnxLccSAtkDJVYbixttjj9rB0y43tbJdNkkkFjMaJmgGXV=s48-c-k-c0x00ffffff-no-rj",
    username: "ManishKharage",
    isFollowing: true,
    caption:
      "Busy day at the feeder. The yellow leaves make the perfect backdrop for these little visitors.",
    isLiked: true,
    likeCount: 6700,
    commentCount: 130,
    shareCount: 850,
    isMuted: true,
  },
  {
    id: 6,
    video: "./reels/video6.mp4",
    profile:
      "https://yt3.ggpht.com/4N1jBIz0ZzRxmLpzzxfJ8M6E10TwiXnDVojOebAnCHOMsafybiQmgmrWb8qN5_vLwnqZCcD3is8=s48-c-k-c0x00ffffff-no-rj",
    username: "SaifShawaf",
    isFollowing: true,
    caption: "He knows the capital of every country in the world!",
    isLiked: true,
    likeCount: 105000,
    commentCount: 4500,
    shareCount: 22000,
    isMuted: true,
  },
  {
    id: 7,
    video: "./reels/video7.mp4",
    profile:
      "https://yt3.ggpht.com/o3d6zCVHaaheHbpO4m3cQJfZgo5Q75LGbSkYxaF3Or02GYgKHXmAvbzRebrOo53BVGtxkqs1=s48-c-k-c0x00ffffff-no-rj",
    username: "AkkiTalkss",
    isFollowing: true,
    caption: "Valorant ki galti hai saari!",
    isLiked: true,
    likeCount: 89000,
    commentCount: 2300,
    shareCount: 15000,
    isMuted: true,
  },
  {
    id: 8,
    video: "./reels/video8.mp4",
    profile: "https://randomuser.me/api/portraits/men/90.jpg",
    username: "bboy_underground",
    isFollowing: false,
    caption: "Cypher sessions. Bringing the power moves to the block party.",
    isLiked: false,
    likeCount: 28900,
    commentCount: 670,
    shareCount: 3400,
    isMuted: true,
  },
  {
    id: 9,
    video: "./reels/video9.mp4",
    profile: "https://randomuser.me/api/portraits/men/15.jpg",
    username: "gym_fails_and_wins",
    isFollowing: true,
    caption:
      "When you need that extra motivation to hit your cardio goals. Whatever works, right?",
    isLiked: true,
    likeCount: 210000,
    commentCount: 5600,
    shareCount: 45000,
    isMuted: true,
  },
  {
    id: 10,
    video: "./reels/video10.mp4",
    profile: "https://randomuser.me/api/portraits/women/22.jpg",
    username: "street_groove_style",
    isFollowing: false,
    caption:
      "Just caught the vibe on this track. Freestyle sessions are always the best therapy.",
    isLiked: false,
    likeCount: 15600,
    commentCount: 420,
    shareCount: 1200,
    isMuted: true,
  },
];

const reelsSection = document.querySelector("section");

function addData() {
  var clutter = "";
  reels.forEach((reel, idx) => {
    clutter += `<div class="reel">
        <video autoplay loop ${reel.isMuted ? "muted" : ""} class="video" src="${reel.video}"></video>
        <div class="play"><i class="ri-play-fill"></i></div>
        <div id="${idx}" class="volume"><i class="${reel.isMuted ? 'ri-volume-mute-fill' : 'ri-volume-up-fill'}"></i></div>
        <div class="bottom">
          <div class="info">
            <div class="user">
              <img
                src="${reel.profile}"
                alt="">
              <span>${reel.username}</span>
            </div>
            <div class="follow">
              <span>•</span>
              <button id="${idx}" class="follow">${
                reel.isFollowing ? "Unfollow" : "Follow"
              }</button>
            </div>
          </div>
          <span class="caption">
            ${reel.caption}
          </span>
          <div class="audio">
            <i class="ri-music-2-fill"></i>
            <span>${reel.username} · Original audio</span>
          </div>
        </div>
        <div class="right">
          <div id="${idx}" class="like">
            <h4 class="like-icon">${
              reel.isLiked
                ? '<i class="fill ri-heart-fill"></i>'
                : '<i class="ri-heart-line"></i>'
            }</h4>
            <h6>${reel.likeCount}</h6>
          </div>
          <div class="comment">
            <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
            <h6>${reel.commentCount}</h6>
          </div>
          <div class="share">
            <h4 class="share-icon"><i class="ri-share-forward-line"></i></h4>
            <h6>${reel.shareCount}</h6>
          </div>
          <!-- <div class="save">
            <h4 class="save-icon"><i class="ri-bookmark-line"></i></h4>
          </div> -->
          <div class="more">
            <h4 class="more-icon"><i class="ri-more-2-line"></i></h4>
          </div>
        </div>
      </div>`;
  });

  reelsSection.innerHTML = clutter;
}

addData();

reelsSection.addEventListener("click", function (dets) {
  const elem = dets.target;
  const reel = reels[elem.id];

  if (elem.className === "like") {
    reel.isLiked = !reel.isLiked;
    reel.isLiked ? reel.likeCount++ : reel.likeCount--;
    addData();
  }

  if (elem.className === "follow") {
    reel.isFollowing = !reel.isFollowing;
    addData();
  }

  if (elem.className === "volume") {
    reel.isMuted = !reel.isMuted;
    addData();
  }

  if (elem.className === "video") {
    if (elem.paused) {
      elem.play();
      elem.nextElementSibling.style.display = "none";
    } else {
      elem.pause();
      elem.nextElementSibling.style.display = "block";
    }
  }
});
