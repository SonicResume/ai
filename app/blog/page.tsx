"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function BlogPage() {
  // Track which article is currently selected. null means show the full list.
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  const blogPosts = [
    {
      id: 1,
      title: "How Automated Document Shorteners Speed Up Engineering Workspaces",
      date: "May 27, 2026",
      body: "In modern software development, raw clarity is key. As development pipelines scale, repositories become bloated with extensive change histories, unorganized project scopes, and dense layout documentation files. Automated text processing engines solve this bloat. By utilizing intelligent parsing algorithms, these nodes extract critical code frameworks, isolate core metrics parameters, and compile lengthy archives into modern micro-documents instantly. Engineering teams using automated shorteners report forty percent faster onboarding times, clearer ticket tracking logs, and seamless environment alignment across both local files and cloud nodes.",
      desc: "In modern software development, clarity is key. Learn how compiling raw text archives into sharp micro-documents improves team onboarding speeds and cuts repository clutter."
    },
    {
      id: 2,
      title: "The Simple Guide to Testing Multi-Language Scripts in Secure Sandboxes",
      date: "May 18, 2026",
      body: "Isolating runtime bugs before deploying files to active production networks saves thousands of developer hours. When multiple script languages run concurrently inside a backend processor cluster, configuration tracking becomes tricky. Secure local sandboxes create a completely isolated environment block. This lets engineers feed test parameters and raw node words into running script pipelines safely. If a memory leak or logical error occurs, the sandbox catches the exception automatically, prints detailed error logs, and protects the global cloud clusters from resource exhaustion or system crashes.",
      desc: "Isolating logic bugs before deploying code to live networks saves thousands of developer hours. Discover modern best practices for background parsing and script monitoring."
    },
    {
      id: 3,
      title: "Building Consistent Talent Sorting Pipelines with Smart Metric Tools",
      date: "May 10, 2026",
      body: "Connecting recruitment evaluation criteria directly to candidate sorting grids is changing how modern corporate groups hire talent. Manual summary evaluations often introduce inconsistent review timelines and data path delays. Modern integration bridges solve this constraint by converting raw talent profiles into structured numerical metric layers. Candidate files are automatically parsed for target skills, verification keys, and project parameters. By processing this context layer natively inside a unified network, recruitment teams receive accurate compatibility scores instantly, allowing high-ticket engineering workspaces to scale teams with zero data lag.",
      desc: "Connecting recruitment metrics directly to candidate shortlisting grids is changing the hiring landscape. We dive deep into candidate matching loops and secure data integration filters."
    }
  ];

  // Find the active article if one is clicked
  const activePost = blogPosts.find(post => post.id === selectedPostId);

  return (
    <div style={{ 
      fontFamily: 'system-ui, sans-serif', 
      background: '#ffffff', 
      color: '#1e293b', 
      minHeight: '100vh',
      padding: '40px 16px',
      boxSizing: 'border-box'
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        
        {/* Simple Navigation Bar */}
        <header style={{ marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>
          <Link href="/" style={{ color: '#00469c', textDecoration: 'none', fontWeight: 'bold', marginRight: '20px' }}>Home</Link>
          <button 
            onClick={() => setSelectedPostId(null)} 
            style={{ background: 'none', border: 'none', color: '#00469c', textDecoration: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', padding: 0 }}
          >
            Blog
          </button>
        </header>

        <main>
          {activePost ? (
            /* VIEW A: SHOW FULL ACTIVE ARTICLE CONTENT */
            <article style={{ textAlign: 'left' }}>
              <button 
                onClick={() => setSelectedPostId(null)} 
                style={{ background: 'none', border: 'none', color: '#00469c', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', padding: 0, marginBottom: '20px' }}
              >
                ← Back to Blog List
              </button>
              
              <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '10px', color: '#0f172a', lineHeight: '1.2' }}>
                {activePost.title}
              </h1>
              
              <div style={{ color: '#64748b', fontSize: '13px', marginBottom: '30px' }}>
                Published on {activePost.date}
              </div>

              <p style={{ color: '#334155', fontSize: '16px', lineHeight: '1.8', margin: 0 }}>
                {activePost.body}
              </p>
            </article>
          ) : (
            /* VIEW B: SHOW STANDARD MAIN ARTICLES INDEX LIST */
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '30px', color: '#0f172a', textAlign: 'left' }}>Latest Blog Articles</h1>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {blogPosts.map((post) => (
                  <article key={post.id} style={{ textAlign: 'left' }}>
                    <span style={{ color: '#64748b', fontSize: '13px' }}>{post.date}</span>
                    <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '5px 0 10px 0' }}>
                      <button 
                        onClick={() => setSelectedPostId(post.id)}
                        style={{ background: 'none', border: 'none', color: '#00469c', textDecoration: 'none', fontWeight: 'bold', fontSize: '22px', cursor: 'pointer', padding: 0, textAlign: 'left', lineHeight: '1.3' }}
                      >
                        {post.title}
                      </button>
                    </h2>
                    <p style={{ color: '#475569', fontSize: '15px', lineHeight: '1.6', margin: '0 0 15px 0' }}>
                      {post.desc}
                    </p>
                    <button 
                      onClick={() => setSelectedPostId(post.id)}
                      style={{ background: 'none', border: 'none', color: '#00469c', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', padding: 0 }}
                    >
                      Read Article →
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
