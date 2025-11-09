document.addEventListener("DOMContentLoaded", () => {
  // Кнопка зміни кольору (з головної сторінки)
  const btn = document.getElementById("changeColorBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      document.body.style.background =
        document.body.style.background === "lightblue" ? "#f9f9f9" : "lightblue";
    });
  }

  // Робота з завданнями (tasks.html)
  const form = document.getElementById("taskForm");
  const list = document.getElementById("taskList");

  if (form && list) {
    // Завантаження збережених завдань
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(addTaskToPage);

    // Обробка форми
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("taskTitle").value.trim();
      const desc = document.getElementById("taskDesc").value.trim();
      if (!title || !desc) return;

      const newTask = { title, desc };
      addTaskToPage(newTask);

      tasks.push(newTask);
      localStorage.setItem("tasks", JSON.stringify(tasks));

      form.reset();
    });
  }

  // Функція додавання завдання у HTML
  function addTaskToPage(task) {
    const div = document.createElement("div");
    div.classList.add("task");
    div.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.desc}</p>
      <button class="delete-btn">Видалити</button>
    `;

    // Додавання обробника кнопки "Видалити"
    div.querySelector(".delete-btn").addEventListener("click", () => {
      div.remove();
      const updated = tasks.filter((t) => t.title !== task.title || t.desc !== task.desc);
      localStorage.setItem("tasks", JSON.stringify(updated));
    });

    list.appendChild(div);
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const openItem = document.querySelector('.accordion-item.active');
      const parent = header.parentElement;

      if (openItem && openItem !== parent) {
        openItem.classList.remove('active');
        openItem.querySelector('.accordion-content').style.maxHeight = null;
      }

      parent.classList.toggle('active');
      const content = parent.querySelector('.accordion-content');
      if (parent.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = null;
      }
    });
  });
});

