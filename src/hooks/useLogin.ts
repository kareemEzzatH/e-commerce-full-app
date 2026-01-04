import { useAppDispatch,useAppSelector } from '@store/hooks';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { actAuthLogin, resetUi } from '@store/Auth/authSlice';
import { useForm ,type SubmitHandler} from 'react-hook-form';
import { signInSchema, type TSignInForm } from '@validation/signInSchema';
import { zodResolver } from '@hookform/resolvers/zod';
const useLogin = () => {
    const  [searchParam,setSearcParam]=useSearchParams()
  const navigate=useNavigate()
  const dispatch=useAppDispatch()
  const {loading,error,accessToken}=useAppSelector((state)=>state.auth)
    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm<TSignInForm>({
        mode: "onBlur",
        resolver: zodResolver(signInSchema),
      });
      const onFormSubmit:SubmitHandler<TSignInForm>=(data)=>{
        if (searchParam.get('massege')==="acount_created") {
          setSearcParam('')

        }

        dispatch(actAuthLogin(data)).unwrap().then(()=>{
          navigate('/')
        })
      }
       useEffect(()=>{
          return ()=>{dispatch(resetUi())}}
        ,[dispatch])

return{
    searchParam,
    handleSubmit,
    onFormSubmit,
    register,
    errors,
    loading,
    error,
    accessToken

}
}
export default useLogin
