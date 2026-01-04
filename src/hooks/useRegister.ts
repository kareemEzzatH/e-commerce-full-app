import { useAppDispatch, useAppSelector } from '@store/hooks';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { actAuthRegister, resetUi } from '@store/Auth/authSlice';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { registerSchema, type TRegisterForm } from '@validation/signUpSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import useCheckEmailAvailability from './useCheckEmailAvailability';

const useRegister = () => {
    const dispatch = useAppDispatch()
    const { loading, error, accessToken } = useAppSelector((state) => state.auth)
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        getFieldState,
        trigger,
        formState: { errors },
    } = useForm<TRegisterForm>({
        mode: "onBlur",
        resolver: zodResolver(registerSchema),
    });
    const { emailStatusAvailability, checkEmailAvailability, resetCheckEmailAvailability, enteredEmail } = useCheckEmailAvailability()

    const onFormSubmit: SubmitHandler<TRegisterForm> = (data) => {
        const { firstName, lastName, email, password } = data
        dispatch(actAuthRegister({ firstName, lastName, email, password })).unwrap().then(() => {
            navigate('/login?massege=acount_created')
        })
    };

    const onBlurHandler = async (e: React.FocusEvent<HTMLInputElement>) => {
        await trigger('email')
        const { invalid, isDirty } = getFieldState('email')
        const value = e.target.value
        if (isDirty && !invalid && enteredEmail !== value) {
            checkEmailAvailability(value)

        }
        if (isDirty && invalid && enteredEmail) {
            resetCheckEmailAvailability();
        }

    }
    useEffect(() => {
        return () => { dispatch(resetUi()) }
    }
        , [dispatch])

    return {
        register,
        handleSubmit,
        onBlurHandler,
        errors,
        loading,
        error,
        accessToken,
        emailStatusAvailability,
        enteredEmail,
        onFormSubmit
    }
}

export default useRegister
