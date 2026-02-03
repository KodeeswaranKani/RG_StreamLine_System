function Contact() {
    return (
        <section id="contact" className="bg-light container">
            <div className="row">
                <div className="col-12 col-lg-6">
                    <h2 className="text-center my-3">Stay ahead with Us</h2>

                    <form className="mt-4">
                        <input className="form-control mb-2" placeholder="Enter your name" />
                        <input className="form-control mb-2" placeholder="Enter your contact number" />
                        <input className="form-control mb-2" placeholder="Enter your address" />
                        <input className="form-control mb-2" placeholder="Enter your mail id" />
                        <button type="button" className="btn btn-primary w-25 me-2 my-3" > Submit </button>
                        <button type="button" className="btn btn-primary w-25 ms-2 my-3" > Reset </button>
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
