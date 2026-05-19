import { useState } from "react"
import {db} from "../../firebase"
import "./Contact.css"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"

function Contact(){
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    })

    const[error, setError] = useState("")
    const[success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)

    function handleChange(event) {
        const {name, value} = event.target

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }))
    }

    async function handleSubmit(event) {
        event.preventDefault()

        const {name, email, subject, message} = formData

        if(!name || !email || !subject || !message) {
            setError("Please fill in all fields.")
            setSuccess("")
            return
        }

        if(!email.includes("@")){
            setError("Please enter a valid email.")
            setSuccess("")
            return
        }

        try {
            setLoading(true)

            await addDoc(collection(db, "contacts"), {
                name, 
                email,
                subject,
                message,
                createdAt: serverTimestamp(),
            })

            setError("")
            setSuccess("Your message has ben sent successfully")

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            })
        } catch (error) {
            setError("Something went wrong, Please try again.")
            setSuccess("")
            console.log(error)
        }finally{
            setLoading(false)
        }

    }
    
    return (
    
    <section className="contact-page">
        <div className="contact-header">
            <h1>Contact Us</h1>
        </div>

        <div className="contact-container">
            <div className="contact-info">
                <h2>Get in touch</h2>
            <p>
                Have a question, suggestion, or partnership  idea? Send us a message.
            </p>
                <p>
                    We are here to help with your account, orders, games, and general questions
                </p>
                <div className="contact-info__item">
                    <span>Email</span>
                    <p>support@gamesstore.com</p>
                </div>

                <div className="contact-info__item">
                    <span>Phone</span>
                    <p>+44 75 8928 3344 </p>
                </div>

                <div className="contact-info__item">
                    <span>Address</span>
                    <p>ss1B Baker Street, London UK </p>
                </div>

                <div className="contact-info__item">
                    <span>Openning Hours</span>
                    <p>Mon - Fri | 9:00 AM - 6:00 PM</p>
                </div>                
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row__contact">
                    <div className="input-group">
                        <label>Name</label>
                        <input 
                        type="text"
                        name="name"
                        placeholder="Type your name" 
                        value={formData.name}
                        onChange={handleChange}
                        />
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <input 
                        type="email"
                        name="email"
                        placeholder="Type your Email" 
                        value={formData.email}
                        onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <label>Subject</label>
                        <input 
                        type="text"
                        name="subject"
                        placeholder="Type your Email" 
                        value={formData.subject}
                        onChange={handleChange}
                        />
                    </div>
                    <div className="input-group">
                        <label>Message</label>
                        <textarea 
                        name="message"
                        rows={5}
                        placeholder="Type your message" 
                        value={formData.message}
                        onChange={handleChange}
                        />
                    </div>
                    {error && <p className="contact-error">{error}</p>}
                    {success && <p className="contact-success">{success}</p>}
                    <button type="submit" className="contact-btn" disabled={loading}> {loading ? "Sending..." : "Submit"}</button>
                </div>
            </form>
        </div>
    </section>
)
}
export default Contact