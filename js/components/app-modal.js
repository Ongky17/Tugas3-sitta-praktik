const AppModal = {
  template: '#tpl-modal',
  data() {
    return {
      isOpen: false,
      resolvePromise: null,
      rejectPromise: null
    };
  },
  methods: {
    show() {
      this.isOpen = true;
      return new Promise((resolve, reject) => {
        this.resolvePromise = resolve;
        this.rejectPromise = reject;
      });
    },
    confirm() {
      this.isOpen = false;
      if (this.resolvePromise) this.resolvePromise(true);
    },
    close() {
      this.isOpen = false;
      if (this.resolvePromise) this.resolvePromise(false);
    }
  }
};
