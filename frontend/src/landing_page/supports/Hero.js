import React from "react";

function Hero() {
  return(
    <section className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="" style={{textDecoration:"none", color:"white"}}>Track Tickets</a>
     </div>

     <div className="row p-5">
      <div className="col-6 p-3">
        <h1 className="fs-3">Search for an answer or browse help topics to create to create a ticket</h1>
        <input placeholder="Eg. how do I activate F&O" />
        <br />
        <a href="" style={{color:"white", marginRight:"15px"}}>Track account opening </a>
        <a href="" style={{color:"white", marginRight:"15px"}}>Track segment activation </a>
        <a href="" style={{color:"white", marginRight:"15px"}}>Intraday</a>
        <a href="" style={{color:"white", marginRight:"15px"}}>Margins</a>
        <a href="" style={{color:"white", marginRight:"15px"}}>Kite user manual</a>
      </div>

      <div className="col-6 p-3">
        <h1>Featured</h1>
        <ol>
          <li><a href="" style={{color:"white", lineHeight:"1.5"}}>Current Takeovers and Delisting - January 2026</a></li>
          <li><a href="" style={{color:"white", lineHeight:"1.5"}}>Latest Intraday leverages - MIS & CO</a></li>
        </ol>
      </div>
     </div>
    </section>
  );
}

export default Hero;
