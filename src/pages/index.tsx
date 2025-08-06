
import Button from '@/components/button';
import Input from '@/components/input';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import type { RootState } from '@/lib/store/store'; 
import { Addtodo, Edittodo, Removetodo } from '@/lib/store/counterSlice';

const Main =()=>{
  const [value, setValue] = useState("");
   const todoList = useSelector((state: RootState) => state.todo);
   const dispatch = useDispatch();

  const GetTask =(e: React.ChangeEvent<HTMLInputElement>)=>{
    setValue(e.target.value);
    console.log(e.target.value);
  }

  const Addtask =()=>{
    console.log("Add todo:", value);
    if(value.trim()) {
    dispatch(Addtodo(value));
    setValue("");
    }
  }

  const deletTask=(index:number)=>{
     dispatch(Removetodo(index))
  }

  const editTask=(index:number)=>{
     setValue(todoList[index]);
    dispatch(Edittodo({ index, newValue: value }));
  }

  const renderList=(item:string,index:number)=>{
    return(
      <>
      <div>
            {item}
      </div>
      <div onClick={(e)=>{deletTask(index)}}>delete</div>
        <div onClick={(e)=>{editTask(index)}}>edit</div>
      </>
    )
  }

  return(
  <>
  {todoList?
   todoList.map(renderList):
  "No list"}
  <h1>Todo</h1>
  <Input type='text' placeholder='Your tesk....' value={value} onChange={GetTask}/>
  <Button onClick={Addtask} title="Add todo"/>
  </>
 )
}

export default Main;