document.querySelectorAll('.accordion').forEach(b => {
b.onclick = () => {
const p = b.nextElementSibling;
p.style.display = p.style.display==='block'?'none':'block';
}
});