let todoData = [];  
let addTodo = document.querySelector('.btn'); // 按钮
let todoList = document.getElementById('todo-list'); // 获取ul
let newTodoInput = document.getElementById('newTodo'); // 缓存input元素

// 新增按钮
function addNewTodo() {
  const inputValue = newTodoInput.value.trim();  // 内容
  if (inputValue) {
    todoData.push({
      id: Math.floor(Date.now()), // 时间戳作为唯一ID
      title: inputValue,    
      completed: false // 新增任务默认未完成
    });
    newTodoInput.value = ''; // 新增后 清空输入框
    render();  // 最后 重新渲染
  }
}

// 渲染任务列表
function render() {
  let str = '';
  todoData.forEach(function(item) {
    // 绑定completed状态到checkbox的checked属性
     str += `
     <li class="item">
        <div class="flex">
           <input type="checkbox" class="item-check" ${item.completed ? 'checked' : ''}>
           <p class="item-content" style="${item.completed ? 'text-decoration:line-through; color:#999' : ''}>${item.title}</p>
           <span class="close" data-id="${item.id}"> x </span>   <!-- 用id标识删除项 -->
         </div>
     </li>
     `;
  });
  todoList.innerHTML = str;
}

// 切换任务完成状态
function toggleComplete(event) {
  if (event.target.classList.contains('item-check')) {
    const itemId = parseInt(event.target.closest('.item').querySelector('.close').dataset.id);
    const todo = todoData.find(item => item.id === itemId);
    if (todo) {
      todo.completed = event.target.checked; // 同步checkbox状态到数据
      render();
    }
  }
}

// 删除任务
function deleteTodo(event) {
  if (event.target.classList.contains('close')) {
    const itemId = parseInt(event.target.dataset.id); // 用id查找更可靠
    todoData = todoData.filter(item => item.id !== itemId);
    render();
  }
}

// 事件监听
addTodo.addEventListener('click', addNewTodo);
todoList.addEventListener('click', function(event) {
  toggleComplete(event); // 先判断是否是勾选操作
  deleteTodo(event); // 再判断是否是删除操作
});

// 支持回车键新增任务
newTodoInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addNewTodo();
  }
});