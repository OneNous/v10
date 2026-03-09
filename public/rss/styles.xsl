<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
                xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="en">
      <head>
        <title><xsl:value-of select="/rss/channel/title"/> - RSS Feed</title>
        <meta charset="utf-8"/>
        <meta http-equiv="content-type" content="text/html; charset=utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <style type="text/css">
          * {
            box-sizing: border-box;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem;
            background: #0a0a0a;
            color: #e5e5e5;
          }
          h1 {
            color: #66e8fa;
            border-bottom: 2px solid #66e8fa;
            padding-bottom: 0.5rem;
          }
          .intro {
            background: #1a1a1a;
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 2rem;
            border: 1px solid #333;
          }
          .intro a {
            color: #66e8fa;
          }
          .item {
            border-bottom: 1px solid #333;
            padding: 1.5rem 0;
          }
          .item:last-child {
            border-bottom: none;
          }
          .item h2 {
            margin: 0 0 0.5rem 0;
          }
          .item h2 a {
            color: #fff;
            text-decoration: none;
          }
          .item h2 a:hover {
            color: #66e8fa;
          }
          .meta {
            color: #888;
            font-size: 0.875rem;
            margin-bottom: 0.5rem;
          }
          .description {
            color: #aaa;
          }
        </style>
      </head>
      <body>
        <h1><xsl:value-of select="/rss/channel/title"/></h1>
        <div class="intro">
          <p><strong>This is an RSS feed.</strong> Subscribe by copying the URL into your RSS reader.</p>
          <p><xsl:value-of select="/rss/channel/description"/></p>
          <p><a href="/">Visit the website</a></p>
        </div>
        <xsl:for-each select="/rss/channel/item">
          <div class="item">
            <h2>
              <a>
                <xsl:attribute name="href">
                  <xsl:value-of select="link"/>
                </xsl:attribute>
                <xsl:value-of select="title"/>
              </a>
            </h2>
            <div class="meta">
              <xsl:value-of select="pubDate"/>
            </div>
            <div class="description">
              <xsl:value-of select="description"/>
            </div>
          </div>
        </xsl:for-each>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
