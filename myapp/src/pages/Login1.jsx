import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Minimum 8 characters")
});

const Login1 = () => {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("email")} />
            <p>{errors.email?.message}</p>

            <input type="password" {...register("password")} />
            <p>{errors.password?.message}</p>

            <button type="submit" className="tw-bg-blue-500 tw-text-white tw-p-2 tw-rounded-xl tw-my-2">Submit</button>
        </form>
    );
}

export default Login1;