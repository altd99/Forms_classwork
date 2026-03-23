import { useState } from "react";
import { toast } from "react-toastify";
import './index.css'


export function Forms() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const [errors, setErrors] = useState({});
    
    function handleChange(event) {
        setForm((prev) => ({
            ...prev,
            [event.target.name]: event.target.value
        }))
    }

    function validate() {
        let newErrors = {}

        if (!form.name.trim()) {
            newErrors.name = "Name is required"
        } 

        if (!form.email.includes("@")) {
            newErrors.email = "Invalid email"
        }   

        if (form.password.length < 6) {
            newErrors.password = "Min 6 characters"
        }       

        if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match"
        }

        return newErrors

    }

    function handleSubmit(event) {
        event.preventDefault() 

        const validationErrors = validate()

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }

        setErrors({})   
        toast.success("Form successfully sent!")
        console.log(form)

    }

    return (
    <form onSubmit={handleSubmit} className="form">

        <img src="https://i.pinimg.com/736x/8d/a7/61/8da761bbc9cf035c5058bdcc962ad026.jpg" alt="form icon" className="formIcon"/>
        
        <h2>Enter your data</h2>
        
        <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Enter your name"
        className={errors.name ? "errorInput" : ""}/>{errors.name && <p className="error">{errors.name}</p>}

        <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Enter your email"
        className={errors.email ? "errorInput" : ""}/>{errors.email && <p className="error">{errors.email}</p>}

        <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Enter password"
        className={errors.password ? "errorInput" : ""}/>{errors.password && <p className="error">{errors.password}</p>}

        <input
        type="password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm password"
        className={errors.confirmPassword ? "errorInput" : ""}/>{errors.confirmPassword && (<p className="error">{errors.confirmPassword}</p>)}
        
        <button type="submit">Submit</button>
    </form>
    )


    }
