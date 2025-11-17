import React from 'react';

export default function ContactPage(){
  return (
    <div className="container" style={{paddingTop:36}}>
      <h1 style={{textAlign:'center', fontSize:36, fontWeight:800, color:'#f59e0b', marginBottom:18}}>Get in Touch</h1>

      <div className="contact-card">
        <p style={{fontSize:18, fontWeight:700, color:'#111827', marginBottom:12}}>Need to know more about the celebration?</p>
        <p style={{color:'#6b7280', marginBottom:14}}>Reach out to our event organizers! We're here to help make this the best Children's Day ever.</p>

        <p style={{fontWeight:700}}>Email:<a href="mailto:info@kidsfest.com" className="contact-link"> info@kidsfest.com</a></p>
        <p style={{fontWeight:700, marginTop:8}}>Phone:<a href="tel:+1234567890" className="contact-link"> (123) 456-7890</a></p>

        <p style={{marginTop:14, color:'#9ca3af', fontSize:13}}>⚡ Event Location: Rainbow Park, City Center</p>
      </div>
    </div>
  );
}
