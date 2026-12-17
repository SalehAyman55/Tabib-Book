import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"

const emptyForm = {
  name: "",
  department: "",
  experienceYears: "",
  description: ""
}

function AddDoctor() {
  const [departments, setDepartments] = useState([])
  const [departmentsError, setDepartmentsError] = useState("")
  const [form, setForm] = useState(emptyForm)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const fileInput = useRef(null)

  useEffect(() => {
    const controller = new AbortController()

    const fetchDepartments = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/departments/allDepartments`,
          { signal: controller.signal }
        )
        const data = await res.json()

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch departments")
        }

        setDepartments(data)
      } catch (error) {
        if (error.name !== "AbortError") {
          setDepartmentsError(error.message)
        }
      }
    }

    fetchDepartments()

    return () => controller.abort()
  }, [])

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0] || null
    setImage(file)
    setPreview(file ? URL.createObjectURL(file) : "")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (
      !form.name.trim() ||
      !form.department ||
      form.experienceYears === "" ||
      !form.description.trim() ||
      !image
    ) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      setSubmitting(true)

      const formData = new FormData()
      formData.append("name", form.name.trim())
      formData.append("department", form.department)
      formData.append("experienceYears", form.experienceYears)
      formData.append("description", form.description.trim())
      formData.append("image", image)

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/doctors/addDoctors`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          body: formData
        }
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Failed to add doctor")
      }

      toast.success("Doctor added successfully")
      setForm(emptyForm)
      setImage(null)
      setPreview("")
      fileInput.current.value = ""
    } catch (error) {
      toast.error(error.message || "Failed to add doctor")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      className="py-5 min-vh-100"
      style={{ backgroundColor: "#f4f9fb" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-9 col-lg-7">
            <div className="bg-white rounded-4 border shadow-sm p-4 p-md-5">
              <h1
                className="fw-bold text-center mb-4"
                style={{ color: "#102a43" }}
              >
                Add Doctor
              </h1>

              {departmentsError && (
                <div className="alert alert-danger">{departmentsError}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">
                    Doctor Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    className="form-control"
                    value={form.name}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="department" className="form-label fw-semibold">
                    Department
                  </label>
                  <select
                    id="department"
                    name="department"
                    className="form-select"
                    value={form.department}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                  >
                    <option value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department._id} value={department._id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="experienceYears" className="form-label fw-semibold">
                    Experience Years
                  </label>
                  <input
                    id="experienceYears"
                    name="experienceYears"
                    type="number"
                    min="0"
                    className="form-control"
                    value={form.experienceYears}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label fw-semibold">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows="4"
                    className="form-control"
                    value={form.description}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="image" className="form-label fw-semibold">
                    Doctor Image
                  </label>
                  <input
                    id="image"
                    ref={fileInput}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="form-control"
                    onChange={handleImageChange}
                    required
                    disabled={submitting}
                  />
                  {preview && (
                    <img
                      src={preview}
                      alt="Doctor preview"
                      className="rounded-3 border mt-3"
                      style={{ width: 160, height: 160, objectFit: "cover" }}
                    />
                  )}
                </div>

                <button
                  type="submit"
                  className="btn w-100 py-2 fw-semibold text-white"
                  style={{ backgroundColor: "#087f8c" }}
                  disabled={submitting}
                >
                  {submitting ? "Adding Doctor..." : "Add Doctor"}
                </button>
              </form>

              <div className="text-center mt-3">
                <Link to="/allDoctors">View all doctors</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AddDoctor
