/* const videos = document.querySelectorAll(".video__category");
console.log(videos);
videos.forEach((video) => {
  video.addEventListener("click", () => {
    videos.forEach(v => v.classList.remove("video__category--active"))
    video.classList.add("video__category--active");
  });
});
 */
// var swiper = new Swiper(".mySwiper", {
//   slidesPerView: 6,
//   spaceBetween: 0,
//   // centeredSlides: true,

//   navigation: {
//     nextEl: ".swiper-button-next",
//     prevEl: ".swiper-button-prev",
//   },
//   pagination: {
//     el: ".swiper-pagination",
//     clickable: true,
//   },
//   breakpoints: {
//     455: {
//       slidesPerView: 1,
//     },
//     900: {
//       slidesPerView: 3,
//     },
//     1300: {
//       slidesPerView: 4,
//     },
//   },
// });

	// API key
  var apiKey = 'YOUR_API_KEY';

  // Get DOM elements
  var categories = document.querySelectorAll('.video__category');
  var videosGrid = document.getElementById('videos-grid');

  // Fetch videos for a given category
  function fetchVideos(category) {
    // API URL
    var apiUrl = 'http://127.0.0.1:8000/api/videos' + apiKey + '&q=' + category + '&maxResults=6&part=snippet&type=video';

    // Fetch video data from API
    fetch(apiUrl)
      .then(response => response.json())
      .then(data => {
        // Loop through video data and display results
        var html = '';
        data.items.forEach(item => {
          var videoId = item.id.videoId;
          var videoTitle = item.snippet.title;
          var videoThumb = item.snippet.thumbnails.medium.url;
          var videoLink = 'https://www.youtube.com/watch?v=' + videoId;

          // Display video data
          html += '<div class="video"><a href="' + videoLink + '" target="_blank"><img src="' + videoThumb + '" alt="' + videoTitle + '"></a></div>';
        });
        videosGrid.innerHTML = html;
      })
      .catch(error => console.error(error));
  }

  // Add event listeners to categories
  categories.forEach(category => {
    category.addEventListener('click', function() {
      // Remove active class from other categories
      categories.forEach(cat => cat.classList.remove('video__category--active'));

      // Add active class to clicked category
      category.classList.add('video__category--active');

      // Fetch videos for the selected category
      fetchVideos(category.dataset.category);
    });
  });

  // Fetch videos for the initially selected category
  fetchVideos('most-viewed');