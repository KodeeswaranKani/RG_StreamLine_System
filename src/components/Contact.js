import { useState } from "react";


function Contact() {

    const initialState = {
        name: "",
        email: "",
        contact: "",
        address: "",
    };

    const [formData, setFormData] = useState(initialState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
 
    const formSubmitting = async (e) => {
        e.preventDefault();
        if(formData.name && formData.email && formData.contact && formData.address){
            localStorage.setItem("userFormData", JSON.stringify(formData));  
            console.log('formdata : ', formData);

                // await fetch("https://script.google.com/macros/s/AKfycbyeK3D4c78tLvUYqwxAJ5Lk61I28zsof0fhwYd5l-DEwJaNne5PuGxxmkru8VI69L2T-Q/exec", {
                // method: "POST",
                // body: JSON.stringify(formData),
                // headers: {
                //     "Content-Type": "application/json"
                // }
                // });
                    try {
                    const res = await fetch("https://script.google.com/macros/s/AKfycbyeK3D4c78tLvUYqwxAJ5Lk61I28zsof0fhwYd5l-DEwJaNne5PuGxxmkru8VI69L2T-Q/exec", {
                        method: "POST",
                        // headers: { "Content-Type": "application/json" },
                        headers: { "Content-Type": "application/x-www-form-urlencoded" },
                                body: JSON.stringify(formData),
                    });

                    const data = await res.json();
                    console.log("Response:", data);
                    } 
                    catch (err) {
                    console.error("Fetch error:", err);
                    }

        }
    }

    
    const formReset = () => {
        setFormData(initialState);
    }

    return (
        <section id="contact" className="bg-light container">
            <div className="row">
                <div className="col-12 col-lg-6">
                    <h2 className="text-center my-3">Stay ahead with Us</h2>

                    <form className="mt-4" onSubmit={formSubmitting}>

                        <label className="col-12 col-md-4 col-form-label">Name : </label>
                        <input className="form-control mb-2 col-12 col-md-8 d-inline" placeholder="Enter your name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required />

                        <label className="col-12 col-md-4 col-form-label">Email ID : </label>
                        <input className="form-control mb-2 col-12 col-md-8 d-inline" placeholder="Enter your mail id"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required />

                        <label className="col-12 col-md-4 col-form-label">Contact Number : </label>                        
                        <input className="form-control mb-2 col-12 col-md-8 d-inline" placeholder="Enter your contact number"
                            type="number"
                            name="contact"
                            value={formData.contact}
                            onChange={handleChange}
                            required />

                        <label className="col-12 col-md-4 col-form-label">Address : </label>                            
                        <input className="form-control mb-2 col-12 col-md-8 d-inline" placeholder="Enter your address"
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required />
                        <button type="submit" className="btn btn-primary w-25 me-2 my-3" > Submit </button>
                        <button type="button" className="btn btn-primary w-25 ms-2 my-3" onClick={() => formReset()}> Reset </button>
                    </form>
                </div>

                <div className="col-12 col-lg-6">
                    <h2 className="text-center my-3">Contact Us</h2>
                    <p className="text-center mt-3">
                        📍 No.38 X, Santhai Thoppu South Street, <br />
                        Kilappavoor – 627806, <br />
                        Tenkasi, <br />
                        Tamilnadu - India. <br /><br />
                        📞 +91 9944586996, +91 9750679996
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Contact;
