import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";

/** DRAFT terms & conditions — review before relying on it. */
const Terms = () => (
  <LegalPage title="Terms & Conditions" lastUpdated="7 December 2026">
    <div>
      <h2>About these terms</h2>
      <p>
        These terms apply to your use of aspireedgegroup.com, operated by Aspireedge Private Limited, Bhubaneswar,
        Odisha, India. By using this website you agree to them.
      </p>
    </div>

    <div>
      <h2>Use of the website</h2>
      <ul>
        <li>Use the website only for lawful purposes.</li>
        <li>Do not attempt to disrupt, damage or gain unauthorised access to the website.</li>
      </ul>
    </div>

    <div>
      <h2>Courses, internships and services</h2>
      <p>
        Information on this website is for general guidance. Enrolment, fees, schedules and deliverables for any
        course, internship or service are governed by the specific terms shared at the time of registration or in a
        separate agreement.
      </p>
    </div>

    <div>
      <h2>Intellectual property</h2>
      <p>
        The Aspireedge name, logo and website content belong to Aspireedge Private Limited and may not be reused
        without written permission.
      </p>
    </div>

    <div>
      <h2>Liability</h2>
      <p>
        We try to keep this website accurate and available, but we do not guarantee that it is error-free or
        uninterrupted. To the extent the law allows, we are not liable for losses arising from its use.
      </p>
    </div>

    <div>
      <h2>Privacy</h2>
      <p>
        How we handle personal information is described in our <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </div>

    <div>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, with courts in Odisha having jurisdiction.</p>
    </div>

    <div>
      <h2>Contact</h2>
      <p>
        Aspireedge Private Limited, Bhubaneswar, Odisha, India
        <br />
        Email: <a href="mailto:connect@aspireedgegroup.com">connect@aspireedgegroup.com</a>
      </p>
    </div>
  </LegalPage>
);

export default Terms;
