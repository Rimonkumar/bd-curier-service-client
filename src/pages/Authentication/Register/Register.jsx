import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const { createUser } = useAuth();

   const onSubmit = data => {
    console.log(data);

    createUser(data.email, data.password)
      .then(result => {
        console.log(result.user);
      })
      .catch(error => console.error(error));
  };


return (
    <div>
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-5xl font-bold">Creact An account</h1>

                    <fieldset className="fieldset">
                        <label className="label">Full Name</label>

                        <input
                            type="text"
                            className="input"
                            placeholder="Full Name"
                            {...register("fullName")}
                        />

                        <label className="label">Email</label>
                        <input type="email"  {...register("email", { required: true })} className="input" placeholder="Email" />
                        {
                            errors.email?.type === 'required' && <p className='text-red-400'>Email is required</p>
                        }


                        <label className="label">Password</label>
                        <input type="password"  {...register("password", { required: true, minLength: 6 })} className="input" placeholder="Password" />
                        {
                            errors.password?.type === 'required' && <p className='text-red-400'>Password is required</p>
                        }

                        {
                            errors.password?.type === 'minLength' && <p className='text-red-400'>Password Must be 6 character</p>
                        }
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-primary text-black mt-4">Register</button>
                    </fieldset>
                </div>
            </div>
        </form>



    </div>



);
};

export default Register;