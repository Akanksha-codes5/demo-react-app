import Footer from './Footer';
import Header from './Header';

import './table.css';
function Contact() {
    const contactData = [
        {
            information: "ADMISSIONS",
            name: " Mr.G B Jyothi Ganesh",
            designation: "Secretary",
            email: "gbjg@gmail.com ",
            contact: "+918164021402",
        },
        {
            information: "ADMISSIONS FOR NORTH EAST STUDENTS",
            name: " Mr.Bappi Das",
            designation: "CIT Associate",
            email: "mythikona@gmail.com",
            contact: "+919954099366",
        },
        {
            information: "ACADEMIC MATTERS",
            name: "Dr.Anil Kumar G",
            designation: "Dean (Academic)",
            email: "anileverywhere@cittumkur.org",
            contact: "+9181050159518",
        },
        {
            information: "BUSINESS ALLIANCE & INDUSTRY/INSTITUTE PARTNERSHIP",
            name: "Dr.C P.Shantala",
            designation: "Vice Principal",
            email: "shantala.cp@cittumkur.org",
            contact: "08131-223818",
        },
        {
            information: "RESEARCH AND INDUSTRIAL COLLABORATIONS",
            name: "Dr.C P.Shantala",
            designation: "Vice Principal",
            email: "shantala.cp@cittumkur.org",
            contact: "08131-223818",
        },
    ]
    return (
        <>
            <Header />
            <div style={{ margin: "20px 0px 10px 0px" }}>
                <h2 style={{ marginBottom: "20px" }}>Key Contacts</h2>
                <table style={{ borderCollapse: "collapse", cellSpacing: "0px", cellPadding: "0px" }}>
                    <tr>
                        <th>INFORMATION ON</th>
                        <th>CONTACT PERSON</th>
                        <th>DESIGNATION </th>
                        <th>EMAIL</th>
                        <th>CONTACT NUMBER</th>
                    </tr>

                    {contactData.map((item) => (
                        <>
                            <tr>
                                <td>{item.information}</td>
                                <td>{item.name}</td>
                                <td>{item.designation}</td>
                                <td>{item.email}</td>
                                <td>{item.contact}</td>
                            </tr>
                        </>
                    ))}
                </table>
            </div>
            <Footer />
        </>
    )
}
export default Contact;