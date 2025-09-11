import React from 'react'

export default function Form() {
    const arr=[]
    let i=0
    const firstname =(event)=>{
        arr[i]=(event.target.value)
    }
    const lastname =(event)=>{
        arr[i].push(event.target.value)
    }
    const age =(event)=>{
        arr[i].push(event.target.value)
    }
    const branch =(event)=>{
        arr[i].push(event.target.value)
    }
    const college =(event)=>{
        arr[i].push(event.target.value)
    }
    const CGPA =(event)=>{
        arr[i].push(event.target.value)
    }
    const CurrentYear =(event)=>{
        arr[i].push(event.target.value)
    }
    const GraduateYear =(event)=>{
        arr[i].push(event.target.value)
    }
    i++
    const final =(event)=>{
        event.preventDefault()
        for(let i=0;i<arr.length;i++){
            console.log(arr[i]);
        }
        console.log("sdfg");

    }
    return (
    <div className='border-2 flex p-7 justify-center'>
        <form action="" className='flex flex-col justify-center w-[400px]'> 
        <label htmlFor="" className='font-semibold'>FirstName :</label>
        <input type="text" name="" id="" onChange={(event)=>{firstname(event)}} className='border-4 border-solid h-11'/> <br />
        <label htmlFor="" className='font-semibold'>LastName :</label>
        <input type="text" name="" id="" onChange={(event)=>{lastname(event)}} className='border-4 border-solid h-11'/> <br />
        <label htmlFor="" className='font-semibold'>Age :</label>
        <input type="number" name="" id="" onChange={(event)=>{age(event)}} className='border-4 border-solid h-11'/> <br />
        <label htmlFor="" className='font-semibold'>Branch :</label>
        <select name="" id="" onChange={()=>branch(event)} className='border-4 border-solid  text-center h-11'>
            <option value="Aiml">AIML</option>
            <option value="CSE">CSE</option>
            <option value="DS">DS</option>
        </select> <br />
        <label htmlFor="" className='font-semibold'>College :</label>
        <input type="text" name="" id="" onChange={(event)=>{college(event)}} className='border-4 border-solid h-11'/> <br />


        <label htmlFor="" className='font-semibold'>CGPA :</label>
        <input type="number" name="" id="" onChange={(event)=>{CGPA(event)}} className='border-4 border-solid h-11'/> <br />


        <label htmlFor="" className='font-semibold'>Current Year :</label>
        <input type="number" name="" id="" onChange={(event)=>{CurrentYear(event)}} className='border-4 border-solid h-11'/> <br />

        <label htmlFor="" className='font-semibold'>Graduate Year :</label>
        <input type="number" name="" id="" onChange={(event)=>{GraduateYear(event)}} className='border-4 border-solid h-11'/> <br />
        <input type="submit" name="" id="" onClick={()=>final()}/>
        </form>
    </div>
    )
}
