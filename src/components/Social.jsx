import React, { useContext } from 'react';
import { SocialIcon } from 'react-social-icons';
import { ThemeContext } from 'styled-components';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';

const LABELS = {
  linkedin: 'LinkedIn',
  whatsapp: 'WhatsApp',
  email: 'Email',
  github: 'GitHub',
};

function Social() {
  const theme = useContext(ThemeContext);
  const data = useFetch(endpoints.social);

  if (!data) return null;

  return (
    <div className="social-row">
      {data.social.map((social) => (
        <SocialIcon
          key={social.network}
          className="social-row__icon"
          style={{ width: 42, height: 42 }}
          url={social.href}
          network={social.network}
          bgColor={theme.socialIconBgColor}
          fgColor={theme.socialIconFgColor}
          target="_blank"
          rel="noopener noreferrer"
          title={LABELS[social.network] || social.network}
          label={LABELS[social.network] || social.network}
        />
      ))}
    </div>
  );
}

export default Social;
