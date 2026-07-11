import "./App.css";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z
  .object({
    name: z.string().min(2, "Name must contain at least 2 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    darkMode: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    alert("Settings saved successfully!");
    console.log(data);
    reset();
  };

  return (
    <div className="container">
      <h1>User Settings</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          {...register("name")}
          aria-invalid={!!errors.name}
        />
        <span>{errors.name?.message}</span>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          {...register("email")}
          aria-invalid={!!errors.email}
        />
        <span>{errors.email?.message}</span>

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          {...register("password")}
          aria-invalid={!!errors.password}
        />
        <span>{errors.password?.message}</span>

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          {...register("confirmPassword")}
          aria-invalid={!!errors.confirmPassword}
        />
        <span>{errors.confirmPassword?.message}</span>

        <label className="checkbox">
          <input type="checkbox" {...register("darkMode")} />
          Enable Dark Mode
        </label>

        <button disabled={!isValid || isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}

export default App;