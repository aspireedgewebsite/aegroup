import LegalPage from "@/components/LegalPage";
import { analyticsEnabled } from "@/lib/analytics";

const Privacy = () => (
  <LegalPage title="Privacy Policy">
    <div>
      <h2>Who we are</h2>
      <p>
        This website (aspireedgegroup.com) is operated by Aspireedge Private Limited, Bhubaneswar, Odisha, India
        ("Aspireedge", "we", "us"). This policy explains what information we collect and how we use it.
      </p>
    </div>

    <div>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you give us, such as your name, email address, phone number and message when you contact us.</li>
        <li>Basic technical data, such as browser type and pages visited, which our hosting provider may log.</li>
        <li>If you press play on a video or open a map, YouTube or Google may collect data under their own policies.</li>
      </ul>
    </div>

    <div>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiries about our courses, internships and services.</li>
        <li>To run, secure and improve this website.</li>
        <li>To meet our legal obligations.</li>
      </ul>
      <p className="mt-3">We do not sell your personal information.</p>
    </div>

    <div>
      <h2>Cookies and analytics</h2>
      <p>
        {analyticsEnabled
          ? "We use Google Analytics and Microsoft Clarity to see which pages are useful. Analytics cookies are only set if you allow them, and the website works the same either way. Your choice is stored in your browser."
          : "This website does not use advertising or analytics cookies. It stores some of its own files in your browser so that pages open faster."}
      </p>
    </div>

    <div>
      <h2>Sharing</h2>
      <p>
        We share information only with service providers that help us run our business (for example, website hosting,
        form delivery and email), or where the law requires it.
      </p>
    </div>

    <div>
      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete the personal information we hold about you by writing to the
        email address below.
      </p>
    </div>

    <div>
      <h2>Other websites</h2>
      <p>
        Our learning platform and other Aspireedge units may run on separate sub-domains, and we link to third-party
        sites such as WhatsApp and social networks. Their own policies apply there.
      </p>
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

export default Privacy;
