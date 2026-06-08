const DoTracking = {
  template: '#tpl-do-tracking',
  props: {
    trackingData: { type: Object, required: true }
  },
  data() {
    return {
      searchQuery: '',
      activeTrackingResult: null,
      newStatus: ''
    };
  },
  components: {
  },
  methods: {
    formatRupiah(value) {
      if (!value) return '';
      return "Rp " + Number(value).toLocaleString("id-ID");
    },
    searchDO() {
      const q = this.searchQuery.trim().toLowerCase();
      if (!q) {
        this.activeTrackingResult = null;
        return;
      }
      
      // Search by DO number or NIM
      let found = null;
      if (this.trackingData[q] || this.trackingData[this.searchQuery.trim()]) {
         found = this.trackingData[q] || this.trackingData[this.searchQuery.trim()];
      } else {
        for (const [doNumber, data] of Object.entries(this.trackingData)) {
          if (data.nim === q) {
            found = data;
            break;
          }
        }
      }
      
      this.activeTrackingResult = found;
    },
    clearSearch() {
      this.searchQuery = '';
      this.activeTrackingResult = null;
    },
    onSearchKeyup(e) {
      if (e.key === 'Enter') {
        this.searchDO();
      } else if (e.key === 'Escape') {
        this.clearSearch();
      }
    },
    addProgress() {
      if (!this.newStatus.trim() || !this.activeTrackingResult) return;
      
      const localeTime = new Date().toLocaleString("id-ID");
      this.activeTrackingResult.perjalanan.push({
        waktu: localeTime,
        keterangan: this.newStatus.trim()
      });
      this.newStatus = '';
    }
  }
};
