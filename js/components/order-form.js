const OrderForm = {
  template: '#tpl-order-form',
  props: {
    pengirimanList: { type: Array, required: true },
    paketList: { type: Array, required: true },
    trackingData: { type: Object, required: true }
  },
  data() {
    return {
      newDO: {
        nomorDO: '',
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: '',
        total: 0
      }
    };
  },
  computed: {
    selectedPaketObj() {
      return this.paketList.find(p => p.kode === this.newDO.paket);
    },
    nextNomorDO() {
      const tahun = new Date().getFullYear();
      const existingCount = Object.keys(this.trackingData).length;
      const nextSeq = existingCount + 1;
      const sequenceFormatted = String(nextSeq).padStart(4, "0");
      return `DO${tahun}-${sequenceFormatted}`;
    }
  },
  watch: {
    // Watcher 2: Update total otomatis ketika paket dipilih
    'newDO.paket': function(newPaketCode) {
      if (newPaketCode) {
        const p = this.paketList.find(x => x.kode === newPaketCode);
        this.newDO.total = p ? p.harga : 0;
      } else {
        this.newDO.total = 0;
      }
    }
  },
  mounted() {
    this.newDO.nomorDO = this.nextNomorDO;
    this.newDO.tanggalKirim = new Date().toISOString().split("T")[0]; 
  },
  methods: {
    formatRupiah(value) {
      return "Rp " + Number(value).toLocaleString("id-ID");
    },
    submitOrder() {
      // Validasi sederhana
      if (!this.newDO.nim || !this.newDO.nama || !this.newDO.ekspedisi || !this.newDO.paket) {
        alert("Mohon lengkapi semua data formulir.");
        return;
      }

      // Pastikan custom DO terbaru selalu diset saat simpan 
      const nomor = this.nextNomorDO;
      this.newDO.nomorDO = nomor;

      const orderData = {
        nomorDO: this.newDO.nomorDO,
        nim: this.newDO.nim,
        nama: this.newDO.nama,
        status: "Dalam Proses",
        ekspedisi: this.newDO.ekspedisi,
        tanggalKirim: this.newDO.tanggalKirim,
        paket: this.newDO.paket,
        total: this.newDO.total,
        perjalanan: [
          {
            waktu: new Date().toLocaleString("id-ID"),
            keterangan: "Data DO dibuat dan menunggu penjadwalan pengiriman"
          }
        ]
      };

      this.$emit('create-do', orderData);

      this.newDO = {
        nomorDO: this.nextNomorDO,
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: new Date().toISOString().split("T")[0],
        total: 0
      };
    }
  }
};
