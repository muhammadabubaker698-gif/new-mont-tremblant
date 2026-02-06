
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body style={{ margin: 0, fontFamily: 'Arial', background: '#000', color: '#fff' }}>
        {children}
      </body>
    </html>
  )
}
