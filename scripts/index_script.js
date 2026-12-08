window.addEventListener("DOMContentLoaded", () => {
  let game_groups = document.getElementsByClassName("game-group");
  let art_featured_groups = document.getElementsByClassName("art-featured-group");
  let blog_groups = document.getElementsByClassName("blog-group");

  for (let index = 0; index < game_groups.length; ++index) {
    const game_group = game_groups.item(index);

    const links = game_group.querySelectorAll("a");
    links.forEach((link) =>
    {
      link.addEventListener("mouseover", (_) =>
      {
        game_group.style.filter = "brightness(125%)";
      });
      link.addEventListener("mouseout", (_) =>
      {
        game_group.style.filter = "brightness(100%)";
      });
    });
  }

  for (let index = 0; index < art_featured_groups.length; ++index) {
    const art_group = art_featured_groups.item(index);

    const links = art_group.querySelectorAll("a");
    links.forEach((link) =>
    {
      link.addEventListener("mouseover", (_) =>
      {
        art_group.style.filter = "brightness(125%)";
      });
      link.addEventListener("mouseout", (_) =>
      {
        art_group.style.filter = "brightness(100%)";
      });
    });
  }

  for (let index = 0; index < blog_groups.length; ++index) {
    const blog_group = blog_groups.item(index);

    const links = blog_group.querySelectorAll("a");
    links.forEach((link) =>
    {
      link.addEventListener("mouseover", (_) =>
      {
        blog_group.style.filter = "brightness(125%)";
      });
      link.addEventListener("mouseout", (_) =>
      {
        blog_group.style.filter = "brightness(100%)";
      });
    });
  }
});
