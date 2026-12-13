import { useFormik } from 'formik';
import React from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import FadeContent from './FadeContent ';

const Contact = () => {
    const validate = useFormik({
        initialValues: {
            name: '',
            email: '',
            textmessage: '',
        },
        validationSchema: Yup.object({
            name: Yup.string().trim().min(4, 'Name must be atleast 4 characters').max(15, 'Name cannot exceed 15 characters').required('Please Enter your Name!'),
            email: Yup.string().trim().email('Enter proper E-mail format!').required('Please Enter your Email!'),
            textmessage: Yup.string().min(6, 'Mininum 6 characters!').required('This field is required!'),
        }),
        onSubmit: (values, { resetForm }) => {
            toast.success('Thanks for your Response!', { position: 'top-center' })
            resetForm();
            localStorage.setItem('Responses', JSON.stringify(values))
        },
    });

    return (
        <FadeContent blur={true} duration={1500} easing="ease-out" initialOpacity={0}>
            <section className="section pb-0">
                <div className="container">
                    <div className="text-center">
                        <p className="eyebrow">Say hello</p>
                        <h2 className="section-title fs-1">Contact</h2>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-12 col-md-10 col-lg-7">
                            <form className="card-elegant p-4 p-md-5 fw-bold" onSubmit={validate.handleSubmit}>
                                <h3 className='fw-bold fs-3 mb-4'>Share your Thoughts!</h3>

                                <div className="mb-3">
                                    <label className="form-label" htmlFor="Text">Name*</label>
                                    <input type="text" name="name" className="form-control p-2" id="Text"
                                        onChange={validate.handleChange} onBlur={validate.handleBlur} value={validate.values.name} />
                                    {validate.errors.name && validate.touched.name && (
                                        <span className="text-danger fw-bold">{validate.errors.name}</span>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label" htmlFor="email">E-mail*</label>
                                    <input type="email" name="email" className="form-control p-2" id="email"
                                        onChange={validate.handleChange} onBlur={validate.handleBlur} value={validate.values.email} />
                                    {validate.errors.email && validate.touched.email && (
                                        <span className="text-danger fw-bold">{validate.errors.email}</span>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label" htmlFor="textarea">Your message*</label>
                                    <textarea name="textmessage" id="textarea" rows={5} className="form-control p-2"
                                        onChange={validate.handleChange} value={validate.values.textmessage}></textarea>
                                    {validate.errors.textmessage && validate.touched.textmessage && (
                                        <span className="text-danger fw-bold">{validate.errors.textmessage}</span>
                                    )}
                                </div>

                                <button className="btn-theme mx-auto d-block mt-3" type="submit">Submit</button>
                            </form>
                        </div>
                    </div>

                    <footer className='site-footer text-center'>
                        <div className="d-flex gap-3 justify-content-center mb-3">
                            <span className="social-icon bi bi-linkedin"
                                onClick={() => { window.open('https://www.linkedin.com/in/jayasurya7200?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app') }}></span>
                            <span className="social-icon bi bi-github"
                                onClick={() => { window.open('https://github.com/jayasuryajayasurya?tab=repositories') }}></span>
                        </div>
                        <p className="mb-0 text-muted-theme fw-semibold">
                            &copy; 2025 JAYA SURYA N. All rights reserved. <br />
                            Designed By Jayasurya N.
                        </p>
                    </footer>
                </div>
            </section>
        </FadeContent>
    );
};

export default Contact;
