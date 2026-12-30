/** WebMCP-Attribute für Formulare (E-017); Astro kennt sie noch nicht. */
declare namespace astroHTML.JSX {
  interface FormHTMLAttributes {
    toolname?: string;
    tooldescription?: string;
  }
  interface SelectHTMLAttributes {
    toolparamdescription?: string;
  }
}
