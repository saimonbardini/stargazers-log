const repositoryList = document.querySelector("#repository-list");
const listStatus = document.querySelector("#list-status");

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    const repositories = await response.json();
    repositories.slice(0, -1).forEach((repository) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.name;
      item.append(link);
      repositoryList.append(item);
    });
    listStatus.textContent = repositories.length ? "" : "No repositories yet.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    listStatus.textContent = "Could not load repositories.";
  }
}

loadRepositories();
