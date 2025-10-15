import { useForm,  } from "react-hook-form"
import type {SubmitHandler} from 'react-hook-form'
import { useNavigate } from "react-router";

interface InputInterface{
    email: string,
    password: string,
    confirmPassword: string
}

const PageSignup = () => {

    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<InputInterface>();


     //methods POST, PUT, PATCH
    // const addUser = useMutation({
    //     mutationKey: ['signup'],
    //     mutationFn: (userInfos) => signup(userInfos),
    //     onSuccess: (data) => {
    //         // <= response from server
    //         console.log(data)
    //         //redirection to signin page
    //     },
    //     onError: (err) => {
    //         console.log(err)
    //     }
    // })
    


    const handleForm: SubmitHandler<InputInterface> = (data) => {
        //
        if (data.password === data.confirmPassword) {
            // => http request
            // const userinfos = {
            //     email: data.email,
            //     password: data.password
            // }
            //addUser.mutate(userinfos)
            
            const reponseFromServer: number = 201
            const token = 'geheheethzrthrtse4634646dfhsrhsrhtsrth'
            if (reponseFromServer === 201) {
                
                if (token) {
                    //store token => REACT.context => localStorage
                    localStorage.setItem('token', JSON.stringify(token))
                    navigate('/signin')
                } else {
                    console.log('Auth failed', 500)
                }
                
            }
        }
    }

    return (
        <div className='flex h-screen items-center justify-center'>
            <form onSubmit={handleSubmit(handleForm)} className="bg-transparent border border-gray-300 p-6 rounded-md max-w-sm mx-auto w-1/3">
                <div className="mb-4">
                    <label htmlFor="email" className="block text-white font-medium mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"
                        {...register('email', { required: true , maxLength:{value: 20, message: 'email trop long'} })}
                    />
                    {errors.email?.type === 'required' && <span>Vous devez remplir cet Input</span>}
                    {errors.email?.type === 'maxLength' && <span>{errors.email?.message}</span>}
                </div>
                <div className="mb-4">
                    <label htmlFor="password" className="block text-white font-medium mb-2">
                        Password
                    </label>
                    <input
                        type="password"
                        id="password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your password"
                        {...register('password', {required: true, minLength: 8})}
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="confirm-password" className="block text-white font-medium mb-2">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        id="confirm-password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Confirm your password"
                        {...register('confirmPassword')}
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-200"
                >
                    Sign Up
                </button>
            </form>
        </div>
    );
};

export default PageSignup;