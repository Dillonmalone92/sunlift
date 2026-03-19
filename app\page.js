// 🚀 ONE-CLICK DEPLOY VERSION (SIMPLIFIED FOR VERCEL)

export default function Home() {
  return (
    <main style={{fontFamily:'Arial, sans-serif',background:'#0f172a',color:'white',minHeight:'100vh',padding:'40px'}}>
      <h1 style={{fontSize:'42px',color:'#fbbf24'}}>SunLift Energy Foundation</h1>
      <p style={{fontSize:'20px',maxWidth:'600px'}}>
        We help churches, schools, and community organizations reduce electricity costs and stay powered during outages using grant-funded solar solutions.
      </p>

      <div style={{marginTop:'30px'}}>
        <h2>What We Do</h2>
        <ul>
          <li>Grant-funded solar installations</li>
          <li>Lower electricity costs</li>
          <li>Energy resilience during outages</li>
        </ul>
      </div>

      <div style={{marginTop:'30px'}}>
        <h2>Who We Help</h2>
        <ul>
          <li>Churches</li>
          <li>Schools</li>
          <li>Community centers</li>
          <li>Nonprofits</li>
        </ul>
      </div>

      <div style={{marginTop:'30px'}}>
        <h2>Partner With Us</h2>
        <p>Email: yourname@gmail.com</p>
      </div>
    </main>
  );
}
