import React from 'react';
import Uhero from '../components/Uhero';
import Head from '../components/Head';
import Description from '../components/Description';
import Paragraph from '../components/Paragraph';

export default function Privacy() {
  return (
    <div>
        <Uhero title="Privacy Policy" des="Your privacy is important to us" text="Learn how we collect, use, and protect your personal information." />
        <Head title="Privacy should be simple to understand." description="A clear approach" text="This Privacy Policy explains how Movies Explorer (“Explorer,” “we,” “us,” or “our”) handles personal information when you browse our website, create an account, or use our movie discovery services. It also explains the choices available to you." />        
        <Description title="Information We Collect" text="We collect information you provide directly to us, such as when you create an account, update your profile, save a title, contact support, or subscribe to our updates. This may include your name, email address, account preferences, and the contents of your messages." />
        <div className="mb-10 mx-auto flex min-h-[25vh] max-w-7xl flex-col justify-center px-5 sm:px-8 lg:min-h-[25vh] lg:px-12">        
        <Paragraph text="We also collect limited technical information when you use Explorer, including your device type, browser, IP address, pages viewed, search activity, and approximate location derived from your IP address." />
        <Paragraph text="We do not sell your personal information. We may share information with trusted service providers that help us host, analyze, secure, and operate Explorer. These partners may only use information to perform services on our behalf." />
        <Paragraph text="We may also disclose information if required by law, to protect the rights and safety of Explorer or others, or as part of a merger, acquisition, or sale of assets. We will provide notice where appropriate." />
        </div>
    </div>
  )
}
