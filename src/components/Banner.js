import { useState,useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import headerImg from "../assets/img/headerimg.png";

const toRotate = ["web developer","BSc physics graduate","BSc honours physics student"];

export const Banner  = () => {
    const [loopNum,setLoopNum] = useState(0);
    const [isDeleting,setIsDeleting]=useState(false)
    const[text,setText]=useState('');
    const period =2000;
    const[delta,setDelta]=useState(300-Math.random()*100)

      useEffect(()=>{
         const tick = ()=>{
        let i = loopNum % toRotate.length
        let fullText = toRotate[i] 
        let updatedText = isDeleting ? fullText.substring(0, text.length -1): fullText.substring (0,text.length +1);

        setText(updatedText);
        if (isDeleting) {
           setDelta(prevDelta => prevDelta/2);
        }
        if (!isDeleting && updatedText === fullText) {
            setIsDeleting(true);
            setDelta(period);
        }else if (isDeleting && updatedText === ''){
           setIsDeleting(false) ;
           setLoopNum(loopNum + 1);
           setDelta(500);
        }
        
    };
      let ticker = setInterval(()=>{
        tick();
        },delta);

        return ()=> {clearInterval(ticker) };
  }, [text, delta, isDeleting, loopNum, period]);
    return(
<section className="banner" id="home">
    <Container>
        <Row className="align-items-centre">
            <Col xs={12} md={6} xl={7}>
            <span className="tagline">
                Welcome to my Portfolio
                <h1>
                  {'Hy I am Mpho Mabushe, a ' } 
                  <span className="wrap">{text}</span>
                  <p>
               I'm a beginner software developer. 
            I thrive on the challenge of bringing website ideas to life,
          enjoying the process of transforming code into functional, 
             usable experiences.
                  </p>
                </h1>
            </span>
             </Col>
            <Col xs={12} md={6} xl={5}>
            <img src={headerImg} alt="Header Img"></img>
            </Col>
              
        </Row>
    </Container>
</section>
    )
}