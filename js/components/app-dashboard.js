const AppDashboard = {
  template: '#tpl-dashboard',
  methods: {
    goTo(tab) {
      this.$emit('change-tab', tab);
    }
  }
};
