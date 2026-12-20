import React from "react";

// Material UI and bootstrap Components import
import { Typography } from "@mui/material";
import { Copyright } from "@mui/icons-material";

// css imports
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer_left">
        <Typography className="footer_name">
          <Copyright className="footer_copyright" /> Ashur Kanwal. All rights reserved.
        </Typography>
      </div>
      <div className="footer-text">
        <Typography>
          If you find any content on this site useful, you’re welcome to reference and share it. If
          you reuse any part of it, please credit Ashur Kanwal and include a link back to the
          original page so others can discover the source. For reproduction of substantial portions,
          please seek prior permission by contacting me at ashurkanwal@yahoo.com.
        </Typography>
      </div>
    </div>
  );
};

export default Footer;
