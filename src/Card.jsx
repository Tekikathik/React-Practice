import React from 'react'
// import image from './assets/react.svg'

const Card=(ele)=>{
  console.log(ele)
  return (
    <>
    <div className='w-svw h-svh'>
      <h2>fhdjkfhkj</h2>
      <div className="flex w-fit">
        <div className="w-[300px] bg-black h-[400px]">
            <div className="w-100% h-[250px]">
                <img src={ele.imgg}/>
            </div>
            <div className="level">
                Advanced
            </div>
            <div className="technologies">

            </div>
            <div className="base">
                <div className="modules">
                  
                </div>
                <div className="time">

                </div>
            </div>
        </div>
      </div>
    </div>
    </>
  );
}
export default Card;
