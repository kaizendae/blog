import { CssBaseline } from '@geist-ui/core';
import Document, {
  DocumentContext,
  DocumentInitialProps,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document';

class MyDocument extends Document {
  static async getInitialProps(
    ctx: DocumentContext,
  ): Promise<DocumentInitialProps> {
    const initialProps = await Document.getInitialProps(ctx);
    const styles = CssBaseline.flush();

    return {
      ...initialProps,
      styles: (
        <>
          {initialProps.styles}
          {styles}
        </>
      ),
    };
  }

  render() {
    return (
      <Html
        lang={
          this.props.__NEXT_DATA__.props.pageProps?.post?.frontMatter?.lang ||
          'en'
        }
        className='scroll-smooth'
      >
        <Head>
          {/* The page color, before any stylesheet loads. Matches --paper. */}
          <style
            dangerouslySetInnerHTML={{
              __html: 'html{background:#fcfaf6}html.dark{background:#191816}',
            }}
          />
          {/* Load the two main fonts early, so text does not change font. */}
          {['literata-latin-opsz-normal', 'dm-sans-latin-variable'].map(
            font => (
              <link
                key={font}
                rel='preload'
                as='font'
                type='font/woff2'
                href={`/static/fonts/paperback/${font}.woff2`}
                crossOrigin='anonymous'
              />
            ),
          )}
          <link
            rel='apple-touch-icon'
            sizes='180x180'
            href='/static/favicons/apple-touch-icon.png'
          />
          <link
            rel='icon'
            type='image/png'
            sizes='32x32'
            href='/static/favicons/favicon-32x32.png'
          />
          <link
            rel='icon'
            type='image/png'
            sizes='16x16'
            href='/static/favicons/favicon-16x16.png'
          />
          <link
            rel='icon'
            type='image/svg+xml'
            sizes='any'
            href='/static/favicons/favicon.svg'
          />
          <link rel='manifest' href='/static/favicons/site.webmanifest' />
          <meta name='msapplication-TileColor' content='#191816' />
          <meta name='theme-color' content='#191816' />
          <link rel='alternate' type='application/rss+xml' href='/feed.xml' />
        </Head>
        <body className='antialiased'>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
