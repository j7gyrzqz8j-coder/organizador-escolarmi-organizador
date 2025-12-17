document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const dueDateInput = document.getElementById('dueDateInput');
    const subjectSelect = document.getElementById('subjectSelect');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const notesInput = document.getElementById('notesInput');
    const weeklyCalendarDiv = document.getElementById('weeklyCalendar');

    // --- Funciones para Tareas ---

    function addTask() {
        const taskText = taskInput.value.trim();
        const dueDate = dueDateInput.value;
        const subject = subjectSelect.value;

        if (taskText === '') {
            alert('Por favor, escribe una tarea.');
            return;
        }

        // Crear el elemento de la tarea
        const li = document.createElement('li');
        li.classList.add('task-item'); // Clase para estilos condicionales

        const taskInfo = document.createElement('div');
        taskInfo.classList.add('task-info');

        const taskTitle = document.createElement('strong');
        taskTitle.textContent = taskText;
        taskInfo.appendChild(taskTitle);

        const taskDetails = document.createElement('span');
        let details = `Materia: ${subject}`;
        if (dueDate) {
            details += ` | Fecha Límite: ${formatDate(dueDate)}`;
            // Aquí podríamos añadir lógica para "recordatorios" o "alarmas"
            // Por ahora, solo mostramos la fecha.
            li.classList.add('has-reminder'); // Simula que tiene un recordatorio
        }
        taskDetails.textContent = details;
        taskInfo.appendChild(taskDetails);

        li.appendChild(taskInfo);

        // Botón de eliminar
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.onclick = () => {
            li.remove();
            saveTasks(); // Guardar cambios
        };
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

        // Limpiar campos y guardar
        taskInput.value = '';
        dueDateInput.value = '';
        subjectSelect.value = 'General'; // Resetear a la opción por defecto
        saveTasks();
    }

    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('es-ES', options);
    }

    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li').forEach(li => {
            tasks.push({
                text: li.querySelector('.task-info strong').textContent,
                subject: li.querySelector('.task-info span').textContent.split('Materia: ')[1].split(' |')[0],
                dueDate: li.querySelector('.task-info span').textContent.includes('Fecha Límite:') ? li.querySelector('.task-info span').textContent.split('Fecha Límite: ')[1] : null
            });
        });
        localStorage.setItem('schoolTasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const savedTasks = localStorage.getItem('schoolTasks');
        if (savedTasks) {
            const tasks = JSON.parse(savedTasks);
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.classList.add('task-item');

                const taskInfo = document.createElement('div');
                taskInfo.classList.add('task-info');

                const taskTitle = document.createElement('strong');
                taskTitle.textContent = task.text;
                taskInfo.appendChild(taskTitle);

                const taskDetails = document.createElement('span');
                let details = `Materia: ${task.subject}`;
                if (task.dueDate) {
                    details += ` | Fecha Límite: ${task.dueDate}`;
                    li.classList.add('has-reminder');
                }
                taskDetails.textContent = details;
                taskInfo.appendChild(taskDetails);

                li.appendChild(taskInfo);

                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Eliminar';
                deleteBtn.classList.add('delete-btn');
                deleteBtn.onclick = () => {
                    li.remove();
                    saveTasks();
                };
                li.appendChild(deleteBtn);

                taskList.appendChild(li);
            });
        }
    }

    // --- Funciones para Calendario ---

    function renderCalendar() {
        const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        const today = new Date();
        const currentDayOfWeek = today.getDay(); // 0 for Sunday, 1 for Monday, etc.

        // Limpiar calendario anterior
        weeklyCalendarDiv.innerHTML = '';

        // Añadir encabezados de días
        daysOfWeek.forEach(day => {
            const headerDiv = document.createElement('div');
            headerDiv.classList.add('header');
            headerDiv.textContent = day;
            weeklyCalendarDiv.appendChild(headerDiv);
        });

        // Simular días de la semana
        for (let i = 0; i < 7; i++) {
            const dayDiv = document.createElement('div');
            const date = new Date(today);
            date.setDate(today.getDate() + i - currentDayOfWeek); // Ajustar para que el día actual sea el de hoy
            dayDiv.textContent = date.getDate();
            dayDiv.dataset.date = date.toISOString().split('T')[0]; // Guardar fecha en formato YYYY-MM-DD

            // Marcar el día actual
            if (date.toDateString() === today.toDateString()) {
                dayDiv.style.backgroundColor = '#3498db';
                dayDiv.style.color = 'white';
                dayDiv.style.fontWeight = 'bold';
            }

            // Aquí podrías añadir lógica para marcar días con tareas pendientes
            // Por ejemplo, iterando sobre las tareas guardadas y comparando fechas.

            weeklyCalendarDiv.appendChild(dayDiv);
        }
    }

    // --- Funciones para Notas ---

    function saveNotes() {
        localStorage.setItem('schoolNotes', notesInput.value);
    }

    function loadNotes() {
        const savedNotes = localStorage.getItem('schoolNotes');
        if (savedNotes) {
            notesInput.value = savedNotes;
        }
    }

    // --- Event Listeners ---
    addTaskBtn.addEventListener('click', addTask);

    // Permitir agregar tarea al presionar Enter en el input de tarea o fecha
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    dueDateInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Guardar notas al escribir
    notesInput.addEventListener('input', saveNotes);

    // --- Inicialización ---
    loadTasks();
    loadNotes();
    renderCalendar();
});