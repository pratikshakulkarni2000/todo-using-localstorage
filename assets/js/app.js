const cl = console.log;

const todoForm = document.getElementById('todoForm');
const todoList = document.getElementById('todoList');
const todoItemControl = document.getElementById('todoItem');



let todoArr;
if(localStorage.getItem('todoArr')){
   todoArr = JSON.parse(localStorage.getItem('todoArr'));

}else{
    todoArr = [];
}

const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

const createList = (arr) => {
    let result = ''; 

    arr.forEach(todo => {
        result += `
                            <li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
                                <strong>${todo.todoItem}</strong>
                                <div>
                                    <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
                                    <i class="fa-solid fa-trash-can text-danger" onclick="onRemove(this)"></i>
                                </div>
                            </li>
        `
    })
    todoList.innerHTML = result;
}
createList(todoArr);

const onEdit = (ele) => {
    let EDIT_ID = ele.closest('li').id;
    cl( 'EDIT_ID',EDIT_ID);

    localStorage.setItem('EDIT_ID',EDIT_ID);

    let EDIT_OBJ = todoArr.find(todo => todo.todoId === EDIT_ID);
    cl(EDIT_OBJ); 

    todoItemControl.value = EDIT_OBJ.todoItem;

    addTodoBtn.classList.add('d-none');
    updateTodoBtn.classList.remove('d-none');
    
}

const onTodoUpdate = () => {
    let UPDATE_ID = localStorage.getItem('EDIT_ID');
    cl('UPDATE_ID',UPDATE_ID);

    let UPDATED_OBJ = {
        todoItem : todoItemControl.value,
        todoId : UPDATE_ID,
    }
    cl(UPDATED_OBJ);
    todoForm.reset();

    let getIndex = todoArr.findIndex(todo => todo.todoId === UPDATE_ID);
    todoArr[getIndex] = UPDATED_OBJ;

    localStorage.setItem('todoArr',JSON.stringify(todoArr));

    let li = document.getElementById(UPDATE_ID);
    li.firstElementChild.innerText = UPDATED_OBJ.todoItem;

    updateTodoBtn.classList.add('d-none');
    addTodoBtn.classList.remove('d-none');

    swal.fire({
        title : `The todoitem with id ${UPDATE_ID} is updated successfully !!!`,
        icon : 'success',
        timer : 3000
    })
}

const onRemove = (ele) => {

  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then(result => {
//   cl(result);
//   cl(result.isConfirmed);
    if(result.isConfirmed){
        let Remove_id = ele.closest('li').id;
        cl(Remove_id);

        let getIndex = todoArr.findIndex(todo => {
            return todo.todoId === Remove_id;
        })
        cl(getIndex);

        let removeObj = todoArr[getIndex];
        todoArr.splice(getIndex,1);
        cl(todoArr);

        localStorage.setItem("todoArr", JSON.stringify(todoArr));
        ele.closest('li').remove();

        swal.fire({
            title : `The todo item ${removeObj.todoItem} is removed successfully !!!`,
            icon : 'success',
            timer : 3000
        })
    }
});


   
}

const onTodoSubmit = (eve) => {
    eve.preventDefault();

    let todoObj = {
        todoItem : todoItemControl.value,
        todoId : uuid()
    }
    cl(todoObj);
    todoForm.reset();

    todoArr.unshift(todoObj);
    cl(todoArr);

    localStorage.setItem("todoArr",JSON.stringify(todoArr));
    // createList(todoArr);
    let li = document.createElement('li');
    li.id = todoObj.todoId;
    li.className = "list-group-item d-flex justify-content-between";
    li.innerHTML = `
                                <strong>${todoObj.todoItem}</strong>
                                <div>
                                    <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
                                    <i class="fa-solid fa-trash-can text-danger" onclick="onRemove(this)"></i>
                                </div>
    `
    todoList.prepend(li);
     swal.fire({
        title:'New todo item added successfully !!!',
        icon : 'success',
        timer :3000
    })
   
}












































































// const onTodoSubmit = (eve) => {
//     // cl(`submitted!!`)
//     eve.preventDefault();

//     let todoObj = {
//         todoItem : todoItemControl.value,
//         todoId : uuid()
//     }
//     cl(todoObj);
//     todoForm.reset();

//     todoArr.unshift(todoObj);

//     localStorage.setItem('todoArr',JSON.stringify(todoArr));
//     // createList(todoArr);

//     let li = document.getElementById('li');
//     li.id = todoObj.todoId;
//     li.className = "list-group-item d-flex justify-content-between" ;
//     li.innerHTML = `<strong>${todoObj.todoItem}</strong>
//                     <div>
//                         <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
//                         <i class="fa-solid fa-trash-can text-danger" onclick="onEdit(this)"></i>
//                      </div>
//     `
//     todoList.prepend(li);
//     FileSystemWritableFileStream.fire({
//         title:'New todoItem added successfully !!!',
//         timer: 3000,
//         icon: successs
//     })

// }




todoForm.addEventListener('submit',onTodoSubmit);
updateTodoBtn.addEventListener('click',onTodoUpdate);
















