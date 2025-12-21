import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App5.css'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import ProfileData from './Profile'
import { BrowserRouter, Routes, Route, } from 'react-router-dom'
import PageNotFound from './PageNotFound'
import Department from './Department'
import ComputerScience from './ComputerScience'
import InformationScience from './InformationScience'
import ElectronicsComm from './Electronics&Comm'
import ProfileDetails from './ProfieDetails'

export default function App() {
    return (
        <>
            <BrowserRouter basename="/demo-react-app">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/Department" element={<Department />}>
                        <Route path="ComputerScience" element={<ComputerScience />} />
                        <Route path="InformationScience" element={<InformationScience />} />
                        <Route path="ElectronicsAndCommunication" element={<ElectronicsComm />} />
                    </Route>
                    <Route path="/Profile" element={<ProfileData />} />
                    <Route path="/Profile/:id" element={<ProfileDetails/>}/>
                    <Route path='*' element={<PageNotFound />} />

                </Routes>

            </BrowserRouter>
        </>
    )
}


