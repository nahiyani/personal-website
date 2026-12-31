# Nahiyan Ishtiaque

Hi, I'm Nahiyan, a Computer Science co-op student at the University of Ottawa and a software developer focused on backend, DevOps, and full-stack work. Here's my personal website to show the world who I am: [nahiyanishtiaque.com](https://nahiyanishtiaque.com). Hope you enjoy!

## Contact

- Email: [nahiyan.ishtiaque@gmail.com](mailto:nahiyan.ishtiaque@gmail.com)
- LinkedIn: [linkedin.com/in/nahiyan-ishtiaque](https://linkedin.com/in/nahiyan-ishtiaque)
- GitHub: [github.com/nahiyani](https://github.com/nahiyani)
- Instagram: [instagram.com/nahiyan_.i](https://instagram.com/nahiyan_.i)
- Website: [nahiyanishtiaque.com](https://nahiyanishtiaque.com)

## Website

![Hero](assets/screenshots/hero-light.png)

![Dark mode](assets/screenshots/hero-dark.png)

![Experience](assets/screenshots/experience.png)

![Projects](assets/screenshots/projects.png)

![Education](assets/screenshots/education.png)

## Contact form email delivery

The contact form uses a Vercel serverless function and Resend to email messages to Nahiyan and send an acknowledgement to the sender. To enable delivery:

1. Create a Resend API key and verify a sending domain in Resend.
2. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in the Vercel project's environment variables. `CONTACT_FROM_EMAIL` must use the verified domain (for example, `Nahiyan <contact@yourdomain.com>`).
3. For local development, add the same variables to the ignored `.env.local` file and run the site with `vercel dev`.

Keep the API key server-side; it must not be added to browser code or committed to the repository.
