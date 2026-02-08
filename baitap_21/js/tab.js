function openTab(id) {
document.querySelectorAll('.tab-content').forEach(t => t.style.display='none');
document.getElementById(id).style.display='block';
}