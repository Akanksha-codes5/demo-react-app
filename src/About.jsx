import Header from "./Header"
import Footer from "./Footer";
function About() {
    return (
        <>
            <Header />

            <div style={{ margin: "20px 0px 10px 0px" }}>
                <h2>About</h2>
                <br></br>
                <p style={{ textAlign: "justify" }}>Channabasaveshwara Institute of Technology (CIT) runs under the auspices of Sri Channabasaveshwara Swamy Rural Education Society (CRED Society). The society was established in 2000 under the Chairmanship of Sri G.S.Basavaraj, the honourable Member of Parliament from Tumkur with a vision to create centres of excellence in education and other related fields and to serve the society to enhance the quality of life through excellence and leadership in professionally relevant education.</p>
                <br></br>
                <p style={{ textAlign: "justify" }}>CIT was established in the year 2001 with the objective of providing quality technical education. The institute is affiliated to Visvesvaraya Technological University, Belgaum, approved by All India Council for Technical Education (AICTE), New Delhi and Recognized by Government of Karnataka. The institute is ISO 9001:2015 Certified. The Institute is located near Gubbi, Tumkur, ~ 80 KM from Bangalore on National Highway 206. The Campus spreads across 60 Acres of lush green land with beautiful landscaping. The area enjoys pleasant atmosphere throughout the year. Students and staff adore the meticulously maintained campus and welcoming natural surroundings which itself is an inspiration to learn and excel.</p>
                <br></br>
                <p style={{ textAlign: "justify" }}>Students from throughout the nation, from different cultures have chosen CIT as their destination for higher education. The set of shared attitudes, values, goals, and practices that characterizes an institution can be felt within minutes of entering the institute.</p>
            </div>

            <Footer />
        </>
    )
}
export default About;