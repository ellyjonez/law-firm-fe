import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  // This is the _document.js file that Next.js uses to customize the HTML document structure.
  // This file is used to set the lang attribute on the <html> element.
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}