import {Container,Row,Col} from "react-bootstrap"
import logo from "../assets/img/mm-logo.png"
import navIcon1 from '../assets/img/icons8-mail-50.png'
import navIcon2 from '../assets/img/nav-icon1.svg'
import navIcon3 from '../assets/img/icons8-github-48.png'




export const Footer = () => {
    return(
<footer className= "footer">
<Container>
<Row className ="align -item-center">
<Col sm={6}>
<img src={logo} alt="logo"/>
</Col>
<Col sm={6} className="text-center text-sm-end">
<div className="social-icon">
    <a href="mailto:wendyxmabushe@gmail.com" rel="noreferrer"><img src={navIcon1} alt="" className="new-icon" /></a>
    <a href="https://www.linkedin.com/in/mphomabushe/"><img src={navIcon2} alt=""/></a>
    <a href="https://github.com/MphoMabushe"><img src={navIcon3} alt="" className ="new-icon"/></a>
</div>
<p>CopyRight 2026 .All Rights Reserved</p>
</Col>
</Row>
</Container>
</footer>
    )
}