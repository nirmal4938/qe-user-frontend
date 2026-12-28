import React from "react";
import { Link } from "react-router-dom";
const About = () => {
  return (
    <React.Fragment>
      <main id="main">
        {/* <!-- ======= Breadcrumbs =======  */}
        <section id="breadcrumbs" class="breadcrumbs">
          <div class="container">
            <div class="d-flex justify-content-between align-items-center">
              <h2>About</h2>
              <ol>
                <li>
                  <Link to="/home">Home</Link>
                </li>
                <li>About</li>
              </ol>
            </div>
          </div>
        </section>
        {/* <!-- End Breadcrumbs  */}

        {/* <!-- ======= About Section =======  */}
        <section id="about" class="about">
          <div class="container">
            <div class="row content">
              <div class="col-lg-12 pt-4 pt-lg-0">
                <p>
                  Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis
                  aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum
                </p>
                <ul>
                  <li>
                    <i class="ri-check-double-line"></i> Ullamco laboris nisi ut
                    aliquip ex ea commodo consequa
                  </li>
                  <li>
                    <i class="ri-check-double-line"></i> Duis aute irure dolor
                    in reprehenderit in voluptate velit
                  </li>
                  <li>
                    <i class="ri-check-double-line"></i> Ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in
                  </li>
                </ul>
                <p class="fst-italic">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- End About Section  */}

        {/* <!-- ======= Team Section =======  */}
        {/* <!-- End Team Section  */}

        {/* <!-- ======= Our Skills Section =======  */}
        {/* <section id="skills" class="skills">
          <div class="container">
            <div class="section-title">
              <h2>Our Skills</h2>
              <p>Check our Our Skills</p>
            </div>

            <div class="row skills-content">
              <div class="col-lg-6">
                <div class="progress">
                  <span class="skill">
                    HTML <i class="val">100%</i>
                  </span>
                  <div class="progress-bar-wrap">
                    <div
                      class="progress-bar"
                      role="progressbar"
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div class="progress">
                  <span class="skill">
                    CSS <i class="val">90%</i>
                  </span>
                  <div class="progress-bar-wrap">
                    <div
                      class="progress-bar"
                      role="progressbar"
                      aria-valuenow="90"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div class="progress">
                  <span class="skill">
                    JavaScript <i class="val">75%</i>
                  </span>
                  <div class="progress-bar-wrap">
                    <div
                      class="progress-bar"
                      role="progressbar"
                      aria-valuenow="75"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </div>

              <div class="col-lg-6">
                <div class="progress">
                  <span class="skill">
                    PHP <i class="val">80%</i>
                  </span>
                  <div class="progress-bar-wrap">
                    <div
                      class="progress-bar"
                      role="progressbar"
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div class="progress">
                  <span class="skill">
                    WordPress/CMS <i class="val">90%</i>
                  </span>
                  <div class="progress-bar-wrap">
                    <div
                      class="progress-bar"
                      role="progressbar"
                      aria-valuenow="90"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div class="progress">
                  <span class="skill">
                    Photoshop <i class="val">55%</i>
                  </span>
                  <div class="progress-bar-wrap">
                    <div
                      class="progress-bar"
                      role="progressbar"
                      aria-valuenow="55"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}
        {/* &lt;!&ndash; End Our Skills Section &ndash;&gt; */}
      </main>
    </React.Fragment>
  );
};

export default About;

{
  /* // <>
    //   <section id="about" className="about">
    //     <div className="container">

    //       <div className="row content">
    //         <div className="col-lg-6">
    //           <h2>Eum ipsam laborum deleniti velitena</h2>
    //           <h3>Voluptatem dignissimos provident quasi corporis voluptates sit assum perenda sruen jonee trave</h3>
    //         </div>
    //         <div className="col-lg-6 pt-4 pt-lg-0">
    //           <p>
    //             Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
    //             velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
    //             culpa qui officia deserunt mollit anim id est laborum
    //           </p>
    //           <ul>
    //             <li><i className="ri-check-double-line"></i> Ullamco laboris nisi ut aliquip ex ea commodo consequa</li>
    //             <li><i className="ri-check-double-line"></i> Duis aute irure dolor in reprehenderit in voluptate velit</li>
    //             <li><i className="ri-check-double-line"></i> Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in</li>
    //           </ul>
    //           <p className="fst-italic">
    //             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
    //             magna aliqua.
    //           </p>
    //         </div>
    //       </div>

    //     </div>
    //   </section> 

    // </> */
}
