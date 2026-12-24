function getBookmarks() {
  const storedBookmarks = localStorage.getItem("bookmarks");

  if (storedBookmarks === null) {
    return [];
  }

  let bookmarks;
  try {
    bookmarks = JSON.parse(storedBookmarks);
  } catch (err) {
    return [];
  }

  if (!Array.isArray(bookmarks)) {
    return [];
  }

  return bookmarks.filter(
    (bookmark) =>
      bookmark !== null &&
      typeof bookmark === "object" &&
      !Array.isArray(bookmark) &&
      typeof bookmark.name === "string" &&
      typeof bookmark.category === "string" &&
      typeof bookmark.url === "string"
  );
}

function displayOrCloseForm() {
  document.getElementById("main-section").classList.toggle("hidden");
  document.getElementById("form-section").classList.toggle("hidden");
}

function displayOrHideCategory() {
  document.getElementById("main-section").classList.toggle("hidden");
  document.getElementById("bookmark-list-section").classList.toggle("hidden");
}

const setCategoryNames = (category) => {
  document
    .querySelectorAll(".category-name")
    .forEach((element) => (element.textContent = category));
};

const displayBookmarks = (category) => {
  const bookmarks = getBookmarks();
  const filteredBookmarks = bookmarks.filter(
    (bookmark) => bookmark.category === category
  );
  const categoryList = document.getElementById("category-list");

  categoryList.innerHTML = "";

  if (filteredBookmarks.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No Bookmarks Found";
    categoryList.appendChild(message);
    return;
  }

  filteredBookmarks.forEach((bookmark) => {
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.id = bookmark.name;
    radio.value = bookmark.name;
    radio.name = "bookmark";

    const label = document.createElement("label");
    label.htmlFor = bookmark.name;

    const anchor = document.createElement("a");
    anchor.setAttribute("href", bookmark.url);
    anchor.textContent = bookmark.name;

    label.appendChild(anchor);
    categoryList.appendChild(radio);
    categoryList.appendChild(label);
  });
};

const addBookmark = () => {
  const nameInput = document.getElementById("name");
  const urlInput = document.getElementById("url");
  const category = document.getElementById("category-dropdown").value;

  const bookmarks = getBookmarks();
  bookmarks.push({
    name: nameInput.value,
    category,
    url: urlInput.value,
  });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  nameInput.value = "";
  urlInput.value = "";

  displayOrCloseForm();
};

const deleteBookmark = () => {
  const category = document.getElementById("category-dropdown").value;
  const selectedRadio = document.querySelector(
    '#category-list input[type="radio"]:checked'
  );

  if (!selectedRadio) {
    return;
  }

  const bookmarks = getBookmarks();
  const updatedBookmarks = bookmarks.filter(
    (bookmark) =>
      !(
        bookmark.name === selectedRadio.value &&
        bookmark.category === category
      )
  );
  localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));

  displayBookmarks(category);
};

document.getElementById("add-bookmark-button").addEventListener("click", () => {
  const category = document.getElementById("category-dropdown").value;
  setCategoryNames(category);
  displayOrCloseForm();
});

document
  .getElementById("close-form-button")
  .addEventListener("click", displayOrCloseForm);

document
  .getElementById("add-bookmark-button-form")
  .addEventListener("click", addBookmark);

document.getElementById("view-category-button").addEventListener("click", () => {
  const category = document.getElementById("category-dropdown").value;
  setCategoryNames(category);
  displayBookmarks(category);
  displayOrHideCategory();
});

document
  .getElementById("close-list-button")
  .addEventListener("click", displayOrHideCategory);

document
  .getElementById("delete-bookmark-button")
  .addEventListener("click", deleteBookmark);
