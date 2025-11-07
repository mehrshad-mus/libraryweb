import Form from 'next/form'
export default function LogiCart(){
    return(
        <Form action={"/LogiCart"} className='shadow-2xl border-cyan-200 border-2 rounded-xl w-[350px] h-[400px] mt-26 flex flex-col justify-around items-center'>
            <h1 className='text-cyan-900 text-2xl font-bold'>log In / sign In</h1>
            <input type="text" name='input1'     placeholder='enter your name' className='w-64 h-10 focus:outline-none hover:[box-shadow:0_0_25px_rgba(83,243,253,0.5)] rounded-[7px] placeholder:text-[14px] placeholder:text-gray-400 border border-gray-400 p-1.5'/>
            <input type="password" name='input1' placeholder='enter your password' className='w-64 h-10 focus:outline-none hover:[box-shadow:0_0_25px_rgba(83,243,253,0.5)] rounded-[7px] placeholder:text-[14px] placeholder:text-gray-400 border border-gray-400 p-1.5'/>
            <input type="email" name='input1'    placeholder='enter your email' className='w-64 h-10 focus:outline-none hover:[box-shadow:0_0_25px_rgba(83,243,253,0.5)] rounded-[7px] placeholder:text-[14px] placeholder:text-gray-400 border border-gray-400 p-1.5'/>
            <button className='bg-cyan-300 text-cyan-900 w-64 h-10 font-bold rounded-[7px] hover:text-cyan-300 hover:bg-cyan-900'>LogIn</button>
        </Form>
    )
}    