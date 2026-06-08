const StockTable = {
  template: '#tpl-stock-table',
  props: {
    stokData: { type: Array, required: true },
    upbjjList: { type: Array, required: true },
    kategoriList: { type: Array, required: true }
  },
  data() {
    return {
      selectedUpbjj: '',
      selectedKategori: '',
      isSafetyAlert: false,
      sortBy: '',
      isEditing: false,
      formItem: this.getEmptyForm()
    };
  },
  computed: {
    kategoriListFiltered() {
      if (!this.selectedUpbjj) return [];
      const categoriesInUpbjj = this.stokData
        .filter(item => item.upbjj === this.selectedUpbjj)
        .map(item => item.kategori);
      return [...new Set(categoriesInUpbjj)];
    },
    filteredData() {
      let data = [...this.stokData];

      if (this.selectedUpbjj) {
        data = data.filter(item => item.upbjj === this.selectedUpbjj);
      }
      if (this.selectedKategori) {
        data = data.filter(item => item.kategori === this.selectedKategori);
      }
      if (this.isSafetyAlert) {
        data = data.filter(item => item.qty < item.safety || item.qty === 0);
      }

      if (this.sortBy === "judul") {
        data.sort((a, b) => a.judul.localeCompare(b.judul));
      } else if (this.sortBy === "qty") {
        data.sort((a, b) => a.qty - b.qty);
      } else if (this.sortBy === "harga") {
        data.sort((a, b) => a.harga - b.harga);
      }

      return data;
    }
  },
  watch: {
    selectedUpbjj(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.selectedKategori = '';
      }
    }
  },
  methods: {
    formatRupiah(value) {
      return "Rp " + Number(value).toLocaleString("id-ID");
    },
    formatQty(value) {
      return value + " buah";
    },
    resetFilter() {
      this.selectedUpbjj = '';
      this.selectedKategori = '';
      this.isSafetyAlert = false;
      this.sortBy = '';
    },
    getEmptyForm() {
      return { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 10, catatanHTML: '' };
    },
    startAdd() {
      this.isEditing = false;
      this.formItem = this.getEmptyForm();
    },
    stripHTML(html) {
      const div = document.createElement("div");
      div.innerHTML = html || "";
      return div.textContent || div.innerText || "";
    },
    startEdit(item) {
      this.isEditing = true;
      this.formItem = { ...item };
      this.formItem.catatanHTML = this.stripHTML(item.catatanHTML);
    },
    saveData() {
      // Validasi sederhana
      if (!this.formItem.kode || !this.formItem.judul) {
        alert("Kode dan Judul wajib diisi!");
        return;
      }
      
      if (this.isEditing) {
        this.$emit('update', this.formItem);
      } else {
        if(this.stokData.some(i => i.kode === this.formItem.kode)) {
          alert("Kode sudah terdaftar!");
          return;
        }
        this.$emit('add', this.formItem);
      }
      this.formItem = this.getEmptyForm();
    },
    async deleteItem(item) {
      this.$emit('delete-request', item.kode);
    }
  }
};
