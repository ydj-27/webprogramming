const toTopEl = document.querySelector('#to-top');

toTopEl.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const scrollFill = document.querySelector('.scroll-fill');

window.addEventListener('scroll', () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const percent = (scrollTop / documentHeight) * 100;

    scrollFill.style.width = `${percent}%`;

});

async function loadGithubRepos() {

    const response =
        await fetch("/api/github/repos");

    const repos =
        await response.json();

    const repoList =
        document.getElementById("repo-list");

    repoList.innerHTML = "";

    repos.forEach(repo => {

        repoList.innerHTML += `
            <div class="repo-card">

                <h3>${repo.name}</h3>

                <p>
                    ${repo.description ?? "설명 없음"}
                </p>

                <div class="repo-meta">
                    <span>⭐ ${repo.stargazers_count}</span>
                    <span>🍴 ${repo.forks_count}</span>
                    <span>${repo.language ?? "-"}</span>
                </div>

                    <a
                        href="${repo.html_url}"
                        target="_blank"
                        class="repo-link">
                        GitHub 보기
                    </a>
                </div>
            `;
        });

    } catch (error) {

        console.error(error);

    }
}

loadGithubRepos();