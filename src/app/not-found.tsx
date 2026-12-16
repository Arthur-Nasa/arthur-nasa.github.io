import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        background: '#09090b',
        color: '#f4f4f5',
      }}
    >
      <p
        style={{
          fontSize: '0.75rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#a1a1aa',
          marginBottom: '0.75rem',
        }}
      >
        404 — Página não encontrada / Page Not Found
      </p>
      <h1 style={{ fontSize: '2rem', fontWeight: 600, margin: '0 0 1rem' }}>
        Arthur Saggioratto
      </h1>
      <p style={{ maxWidth: '32rem', color: '#a1a1aa', lineHeight: 1.6, margin: '0 0 2rem' }}>
        O conteúdo solicitado foi movido ou não existe neste endereço. / The requested page has been
        moved or does not exist.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          borderRadius: '9999px',
          background: '#f4f4f5',
          color: '#09090b',
          fontWeight: 500,
          textDecoration: 'none',
        }}
      >
        Voltar ao início / Back to Home
      </Link>
    </main>
  )
}
