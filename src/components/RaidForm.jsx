import { useState } from "react";


export default function RaidForm({availableClasses, onAddSubmission}) {
    const [form, setForm] = useState({
        name:'',
        class: '',
        snack: '',
        confirm: false, //to make value boolean for checkbox
    })

    const [errors, setErrors] = useState({})

    function handleChange(event) {
        const {name, value, type, checked} = event.target;
        setForm(prevForm => ({
            ...prevForm, [name]: type === 'checkbox' ? checked: value,
        }));
    }

    function validate(form) {
        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name = "Name is required.";
        }

        if (!form.class) {
            newErrors.class = "Please choose a class.";
        }

        if (!form.snack.trim()) {
            newErrors.snack = "Tell us what snack you're bringing.";
        }
        if (!form.confirm) {
            newErrors.confirm = "You must accept your mission to RSVP."
        }

        return newErrors;
     }

    function handleSubmit(event){
        event.preventDefault();

        const newErrors = validate(form);
        if (Object.keys(newErrors).length > 0){
            setErrors(newErrors);
            return; //stop, dont submit
        }

        onAddSubmission(form);
        setForm({
            name: '',
            class: '',
            snack: '',
            confirm: false,
        });
        setErrors({});
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="form-name">Name </label>
                <input
                    id="form-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                />
                {errors.name && <p>{errors.name}</p>}
            </div>
            <div>
                <label htmlFor="form-class">Choose your Class: </label>
                <select
                    id="form-class"
                    name="class"
                    value={form.class}
                    onChange={handleChange}
                    >
                    <option value="">-- Select a class --</option>
                    {availableClasses.map(className => (
                        <option key={className} value={className}>
                            {className}
                        </option>
                    ))}
                </select>
                {errors.class && <p>{errors.class}</p>}
            </div>
            <div>
                <label htmlFor="form-snack">What food are you bringing for the party? </label>
                <input
                    id="form-snack"
                    type="text"
                    name="snack"
                    value={form.snack}
                    onChange={handleChange}
                    />
                    {errors.snack && <p>{errors.snack}</p>}
            </div>
            <div>
                <label htmlFor="form-confirm">
                    <input
                        id="form-confirm"
                        type="checkbox"
                        name="confirm"
                        checked={form.confirm}
                        onChange={handleChange}
                        />
                    Do you accept your mission?
                </label>     
                {errors.confirm && <p>{errors.confirm}</p>}
            </div>

            <button type="submit">Reserve</button>
        </form>
    );
}            