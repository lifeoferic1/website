document.addEventListener("DOMContentLoaded", async () => {
  const contentContainer = document.getElementById("post-content");

  try {
    // Fetch the blog JSON file
    const response = await fetch("../blog.json");
    const blogs = await response.json();

    // Get the slug from the current URL path
    const pathParts = window.location.pathname.split("/");
    const fileName = pathParts[pathParts.length - 1];
    const slug = fileName.replace(".html", "");

    const post = blogs.find((b) => b.slug === slug);

    if (post) {
      // Add TL;DR if it exists
      if (post.tldr) {
        const tldrBlock = document.createElement("div");
        tldrBlock.style.backgroundColor = "#f9f9f9";
        tldrBlock.style.padding = "16px 20px";
        tldrBlock.style.borderRadius = "8px";
        tldrBlock.style.marginBottom = "32px";
        tldrBlock.style.fontSize = "15px";
        tldrBlock.style.borderLeft = "4px solid var(--border-color)";

        tldrBlock.innerHTML = `<strong>TL;DR:</strong> ${post.tldr}`;
        contentContainer.appendChild(tldrBlock);
      }

      // Add content paragraphs
      post.content.forEach((section) => {
        const p = document.createElement("p");
        let text = section.paragraph;

        if (section.highlight) {
          text = text.replace(
            section.highlight,
            `<strong>${section.highlight}</strong>`,
          );
        }

        p.innerHTML = text;
        contentContainer.appendChild(p);
      });
    } else {
      contentContainer.innerHTML =
        '<p style="color:red;">Article content not found in blog data.</p>';
    }
  } catch (error) {
    console.error("Error loading blog content:", error);
    contentContainer.innerHTML =
      '<p style="color:red;">Error loading article content.</p>';
  }
});
