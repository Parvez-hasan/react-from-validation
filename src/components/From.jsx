import { useState } from "react";

const From = () => {

 const [name, setName] = useState ("")
 const [email, setEmail] = useState ("")
 const [password, setPassword] = useState ("")
//  console.log({name, email, password});

 // error heandle //
 const [error, setError] = useState("")

const handleSubmit = (e) => {
  e.preventDefault();
  // perform validation or submit the form
  ValidateForm ();
  setName("");
  setEmail("");
  setPassword("");
};

// const newErrors = { name: 'please enter a valid name';
//                     email: 'please enter a valid email';
//                     password: 'password must be at least 6 characters long'
// };

const ValidateForm = () => {
  const newErrors = {};
  // alert(`Hello ${name} Email: ${email}`)
  if (!name) newErrors.name = "Please enter a valid name";
  if (!email || !/^\S+@+\.S+$/.test(email)) newErrors.email = "Please enter a valid email";
  if (!password || password.length < 6) newErrors.password = "password must be at least 6 characters long";

  setError(newErrors);
  return Object.keys(newErrors).length === 0; // return true if on errors, false otherwise
};
 
  return (
    <div>
      <h1 className='text-center text-3xl font-bold mt-7'>From Validation</h1>

      <form onSubmit={handleSubmit} className='max-w-md mx-auto mt-10 p-6 border border-gray-300 rounded shadow-lg space-y-4'>

        <div className='flex flex-col space-y-2'>
          <label htmlFor="name">Name: </label>
          <input value={name} onChange={(e) => setName(e.target.value)} className='border border-gray-300 p-2 rounded' type="text" id="name" />
          {
          error.name && <p className="text-red-500 italic text-sm">{error.name}</p>
          }
        </div>
        <div className='flex flex-col space-y-2'>
          <label htmlFor="email">Email: </label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className='border border-gray-300 p-2 rounded' type="email" id="email" required />
           {error.email && <p className="text-red-500 italic text-sm">{error.email}</p>}
        </div>
        <div className='flex flex-col space-y-2'>
          <label htmlFor="password">Password: </label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} className='border border-gray-300 p-2 rounded' type="password" id="password" />
           {error.password && <p className="text-red-500 italic text-sm">{error.password}</p>}
        </div>
        <button className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 flex justify-center mx-auto' type='submit'>Submit</button>

      </form>
    </div>
  )
};

export default From;