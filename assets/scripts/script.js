const taskNameInp = document.querySelector('.form__task-name')
const taskDateInp = document.querySelector('.form__date')
const taskCreateBtn = document.querySelector('.form__create')
const tasksDiv = document.querySelector('.tasks')

const addDeleteFunctionToBtn = () => {
	const tasks = document.querySelectorAll('.task')
	tasks.forEach(task => {
		const deleteBtn = task.querySelector('button.task__delete')
		deleteBtn.addEventListener('click', () => {
			tasksDiv.removeChild(deleteBtn.parentNode)
			localStorage.setItem('tasks', tasksDiv.innerHTML)
		})
	})
}

const allTasks = localStorage.getItem('tasks')
tasksDiv.innerHTML = allTasks
addDeleteFunctionToBtn()

const createTask = (title, date) => {
	const taskHTML = `
    <div class="task">
        <h4 class="task__title">${title}</h4>
        <span class="task__datetime">
            <img src="./assets/media/calendar.svg" alt="" />
            ${datetimeFormatter(date)}
        </span>
        <button class="task__delete">
            <img src="./assets/media/close.svg" alt="" />
        </button>
    </div>
`
	return taskHTML
}

const createLink = text => {
	const str = `<a class="header__link" href="#">${text}</a>`
}

//helper
const datetimeFormatter = datetime => {
	const date = datetime.split('T')[0].split('-').reverse().join('.')
	const time = datetime.split('T')[1]
	const formattedDatetime = `${date} - ${time}`
	return formattedDatetime
}

taskCreateBtn.addEventListener('click', () => {
	if (!(taskNameInp.value && taskDateInp.value)) {
		alert('Заполните все поля')
		return
	}
	const newTask = createTask(taskNameInp.value, taskDateInp.value)
	const allTasks = tasksDiv.innerHTML + newTask
	tasksDiv.innerHTML = allTasks
	taskNameInp.value = null
	taskDateInp.value = null
	localStorage.setItem('tasks', allTasks)
	addDeleteFunctionToBtn()
})

// localStorage - локальное хранилище

/*
// localStorage.setItem('name', 'Max') // для хранении
console.log(localStorage.getItem('name'))
localStorage.removeItem('name') // удаляет по ключу
localStorage.clear() // полный очешает
localStorage.setItem('Num', [1, 2, 3])
localStorage.setItem('Num2', JSON.stringify([1, 2, 3]))
localStorage.setItem('Object', JSON.stringify({ login: 'demir' }))
console.log(JSON.parse(localStorage.getItem('Num2')))
console.log(JSON.parse(localStorage.getItem('Object')))
localStorage.clear()

// SessionStorage - после перезагрузки должен очишатся

sessionStorage.setItem('name', 'Aidemir')
sessionStorage.getItem('name')
sessionStorage.removeItem('name')
sessionStorage.clear()

// JSON - Java Script Object Notation
*/
