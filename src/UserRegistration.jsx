import { useState } from "react";

const jobs = {
  Accounting: ["Accountant", "Auditor"],
  IT: ["Developer", "System Administrator"],
  Marketing: ["Marketing Officer", "Content Creator"],
  HumanResources: ["HR Officer", "Recruiter"],
};

const initialForm = {
  username: "johndoe",
  firstname: "John",
  lastname: "Doe",
  gender: "male",
  hobbies: ["music"],
  department: "Accounting",
  job: "Accountant",
};

export default function UserRegistration() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(null);

  function updateField(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function changeDepartment(event) {
    const department = event.target.value;

    setForm({
      ...form,
      department,
      job: jobs[department][0],
    });
  }

  function changeHobby(event) {
    const { value, checked } = event.target;

    setForm({
      ...form,
      hobbies: checked
        ? [...form.hobbies, value]
        : form.hobbies.filter((hobby) => hobby !== value),
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(form);
  }

  function handleReset() {
    setForm(initialForm);
    setSubmitted(null);
  }

  return (
    <main className="registration-page">
      <h1>User Registration</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          value={form.username}
          onChange={updateField}
        />

        <label htmlFor="firstname">Firstname</label>
        <input
          id="firstname"
          name="firstname"
          value={form.firstname}
          onChange={updateField}
        />

        <label htmlFor="lastname">Lastname</label>
        <input
          id="lastname"
          name="lastname"
          value={form.lastname}
          onChange={updateField}
        />

        <fieldset>
          <legend>Gender</legend>

          {["male", "female", "others"].map((gender) => (
            <label key={gender} className="choice">
              <input
                type="radio"
                name="gender"
                value={gender}
                checked={form.gender === gender}
                onChange={updateField}
              />
              {gender}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Hobbies</legend>

          {[
            ["music", "Music"],
            ["movie", "Movies"],
            ["plastic model", "Plastic Model"],
          ].map(([value, text]) => (
            <label key={value} className="choice">
              <input
                type="checkbox"
                value={value}
                checked={form.hobbies.includes(value)}
                onChange={changeHobby}
              />
              {text}
            </label>
          ))}
        </fieldset>

        <label htmlFor="department">Department</label>
        <select
          id="department"
          value={form.department}
          onChange={changeDepartment}
        >
          {Object.keys(jobs).map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        <label htmlFor="job">Job Position</label>
        <select
          id="job"
          name="job"
          value={form.job}
          onChange={updateField}
        >
          {jobs[form.department].map((job) => (
            <option key={job} value={job}>
              {job}
            </option>
          ))}
        </select>

        <div className="buttons">
          <button type="button" onClick={handleReset}>
            Reset
          </button>
          <button type="submit">Submit</button>
        </div>
      </form>

      {submitted && (
        <section className="submitted">
          <h2>Submitted Information</h2>
          <p>Username: {submitted.username}</p>
          <p>Firstname: {submitted.firstname}</p>
          <p>Lastname: {submitted.lastname}</p>
          <p>Gender: {submitted.gender}</p>
          <p>Hobbies: {submitted.hobbies.join(", ")}</p>
          <p>Department: {submitted.department}</p>
          <p>Job: {submitted.job}</p>
        </section>
      )}
    </main>
  );
}
