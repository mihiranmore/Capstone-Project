    function toggle() {
      let menu = document.getElementById("menu");

      if (menu.style.display === "block") {
         menu.style.display = "none";
      }
      else {
         menu.style.display = "block";
      }
    }

    function dark() {
      document.body.style.background = "#333333";
      document.body.style.color = "white";
    }

    function light() {
       document.body.style.background = "white";
       document.body.style.color = "black";
    }

            let images = [
            "https://plus.unsplash.com/premium_photo-1682123895574-912250267375?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            "https://plus.unsplash.com/premium_photo-1663075847012-c781e0d194ce?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            "https://plus.unsplash.com/premium_photo-1682124192684-4d2e54febce0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        ];

        let index = 0;

        setInterval(function() {
            index = (index + 1) % images.length;
            document.getElementById("image").src = images[index]
        }, 3000)