export default {
  content: ['./index.html','./src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { primary:'#123B66', secondary:'#1688E8', accent:'#FF8A30', bg:'#F7FAFD', ink:'#182B3A' },
    fontFamily: { sans: ['Manrope','Inter','system-ui','sans-serif'] },
    boxShadow: { soft:'0 10px 30px -12px rgba(18,59,102,.25)' }
  } }, plugins: []
}
