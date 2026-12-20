/** @type
{import('tailwindcss').Config} */ export default {
content: ["./index.html", "./src/
**/*.{js,jsx}"],
theme: {

extend: {

colors: {

ink: "#172033",

brand: { 50: "#eef4ff", 100:

"#dce8ff", 500: "#4778e8", 600:

"#3566d6", 700: "#2852b5" }

},
boxShadow: { soft: "0 14px 40px
rgba(26, 43, 76, .07)" }
},
plugins: []
};
