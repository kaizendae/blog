import {
  FaFacebook as FacebookIcon,
  FaLinkedinIn as LinkedinIcon,
} from 'react-icons/fa';
import { IoLogoTwitter as TwitterIcon } from 'react-icons/io';
import { SiGmail as EmailIcon, SiReddit as RedditIcon } from 'react-icons/si';
import {
  EmailShareButton,
  FacebookShareButton,
  LinkedinShareButton,
  RedditShareButton,
  TwitterShareButton,
} from 'react-share';

interface ShareProps {
  title: string;
  url: string;
}

export default function Share(props: ShareProps): React.ReactElement {
  const { title, url } = props;

  return (
    <div className='flex items-center justify-center pt-2'>
      <div className='flex w-44 items-center justify-between'>
        <TwitterShareButton aria-label='Twitter' title={title} url={url}>
          <TwitterIcon aria-hidden='true' size={22} />
        </TwitterShareButton>
        <RedditShareButton aria-label='Reddit' title={title} url={url}>
          <RedditIcon aria-hidden='true' size={22} />
        </RedditShareButton>
        <FacebookShareButton aria-label='Facebook' title={title} url={url}>
          <FacebookIcon aria-hidden='true' size={22} />
        </FacebookShareButton>
        <LinkedinShareButton aria-label='LinkedIn' title={title} url={url}>
          <LinkedinIcon aria-hidden='true' size={22} />
        </LinkedinShareButton>
        <EmailShareButton aria-label='Email' title={title} url={url}>
          <EmailIcon aria-hidden='true' size={22} />
        </EmailShareButton>
      </div>
    </div>
  );
}
