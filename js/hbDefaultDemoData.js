/**
 * Dữ liệu mẫu mặc định cho Birthday Card
 */
(function (global) {
  function getDefaultDemoData() {
    return {
      intro: {
        recipientName: "Thân Hà",
      },
      music: {
        tracks: ["./assets/audios/music.m4a"],
        selectedTrackUrl: "./assets/audios/music.m4a",
      },
      book: {
        images: [
          { url: "./assets/album/01.jpg", alt: "Ảnh album 1" },
          { url: "./assets/album/02.jpg", alt: "Ảnh album 2" },
          { url: "./assets/album/03.jpg", alt: "Ảnh album 3" },
          { url: "./assets/album/04.jpg", alt: "Ảnh album 4" },
          { url: "./assets/album/05.jpg", alt: "Ảnh album 5" },
          { url: "./assets/album/06.jpg", alt: "Ảnh album 6" },
          { url: "./assets/album/07.jpg", alt: "Ảnh album 7" },
          { url: "./assets/album/08.jpg", alt: "Ảnh album 8" },
          { url: "./assets/album/09.jpg", alt: "Ảnh album 9" },
          { url: "./assets/album/10.jpg", alt: "Ảnh album 10" },
          { url: "./assets/album/11.jpg", alt: "Ảnh album 11" },
          { url: "./assets/album/12.jpg", alt: "Ảnh album 12" },
          { url: "./assets/album/13.jpg", alt: "Ảnh album 13" },
          { url: "./assets/album/14.jpg", alt: "Ảnh album 14" },
          { url: "./assets/album/15.jpg", alt: "Ảnh album 15" },
          { url: "./assets/album/16.jpg", alt: "Ảnh album 16" },
          { url: "./assets/album/17.jpg", alt: "Ảnh album 17" },
          { url: "./assets/album/18.jpg", alt: "Ảnh album 18" },
          { url: "./assets/album/19.jpg", alt: "Ảnh album 19" },
          { url: "./assets/album/20.jpg", alt: "Ảnh album 20" },
        ],
      },
      letter: {
        title: "Gửi Thân Hà,",
        body:
          "Chúc mừng sinh nhật Thân Hà! Mong rằng mỗi khoảnh khắc trong tuổi mới của bạn sẽ luôn rực rỡ, bình an và tràn ngập tiếng cười.\n\n" +
          "Chúc bạn luôn xinh đẹp, hạnh phúc, vững bước trên mọi hành trình và đạt được mọi ước mơ của mình!",
        signature: "Thương mến.",
      },
      finalGift: {
        enabled: true,
        wishes: [
          "Happy Birthday Thân Hà 💕",
          "Tuổi mới rực rỡ ❤️",
          "Luôn thật hạnh phúc 💖",
        ],
      },
    };
  }

  global.__HB_getDefaultDemoData = getDefaultDemoData;
})(typeof window !== "undefined" ? window : globalThis);
