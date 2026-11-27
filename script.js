const inputPemasukan = document.getElementById('input-pemasukan');

inputPemasukan.addEventListener('input', function(e) {
    let angka = this.value.replace(/[^0-9]/g, '');

    this.value = angka.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
});