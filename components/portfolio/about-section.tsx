export function AboutSection() {
    return (
        <section className="section section-border page-width" id="about" style={{ scrollMarginTop: '5rem' }}>
            <div className="section-heading">
                <div>
                    <p className="eyebrow">ABOUT ME</p>
                    <h2>A bit about me.</h2>
                </div>
            </div>
            <div className="detail-body" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                <p className="detail-description">
                    I&apos;m Derick Kuria, a full stack developer from Kenya who focuses on backend
                    engineering with Java (Spring Boot) and Python (Flask). I enjoy building secure,
                    API-driven applications and turning messy data into tools people can actually use.
                </p>
                <p className="detail-description">
                    My recent work includes a waste collection notification system for Eldoret that
                    sends SMS and WhatsApp alerts to residents. I&apos;ve worked as a developer, a data
                    intern and a technical mentor, and I&apos;m completing a diploma in Information
                    Technology at Zetech University. Outside of code, I volunteer with the Rotaract
                    Club of Westlands.
                </p>
            </div>
        </section>
    )
}