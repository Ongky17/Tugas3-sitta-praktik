const StatusBadge = {
  template: '#tpl-badge',
  props: {
    qty: { type: Number, required: true },
    safety: { type: Number, required: true }
  },
  computed: {
    statusData() {
      if (this.qty === 0) {
        return { text: 'Kosong', class: 'danger', icon: 'fa fa-times-circle' };
      }
      if (this.qty < this.safety) {
        return { text: 'Menipis', class: 'warning', icon: 'fa fa-exclamation-triangle' };
      }
      return { text: 'Aman', class: 'success', icon: 'fa fa-check-circle' };
    }
  }
};
