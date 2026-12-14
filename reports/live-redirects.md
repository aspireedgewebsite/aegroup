Checked on the live site on 14 December 2026, **before** this version was deployed:

| Address | Live result |
|---|---|
| http://aspireedgegroup.com/ | 308 to https://aspireedgegroup.com/ |
| http://www.aspireedgegroup.com/ | 308 to https://www.aspireedgegroup.com/, then to the non-www address |
| https://www.aspireedgegroup.com/about | 308 to https://aspireedgegroup.com/about |
| https://aspireedgegroup.com/nope | 404 |

- **www to non-www** returns 301 in this version (see the local test above). Test it again on the live site after deployment.
- **http to https** stays 308. Vercel does this itself and does not let a site change it to 301. Google treats 308 and 301 the same: both are permanent.
