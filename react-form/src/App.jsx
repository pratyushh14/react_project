import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 2000)); // simulate delay
    console.log("Submitting the form:", data);
  }

  return (
    <div className="form-container">
      <h2 className="form-title">User Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* First Name */}
        <div className="form-group">
          <label>First Name</label>
          <input
            className={errors.firstname ? "input-error" : ""}
            {...register("firstname", {
              required: "First name is required",
              minLength: { value: 3, message: "At least 3 characters" },
              maxLength: { value: 6, message: "At most 6 characters" },
            })}
            placeholder="Enter first name"
          />
          {errors.firstname && <p className="error-msg">{errors.firstname.message}</p>}
        </div>

        {/* Middle Name */}
        <div className="form-group">
          <label>Middle Name</label>
          <input
            {...register("middlename")}
            placeholder="Enter middle name (optional)"
          />
        </div>

        {/* Last Name */}
        <div className="form-group">
          <label>Last Name</label>
          <input
            className={errors.lastname ? "input-error" : ""}
            {...register("lastname", {
              pattern: {
                value: /^[A-Za-z]+$/i,
                message: "Only alphabets allowed",
              },
            })}
            placeholder="Enter last name"
          />
          {errors.lastname && <p className="error-msg">{errors.lastname.message}</p>}
        </div>

        {/* Submit */}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default App;
