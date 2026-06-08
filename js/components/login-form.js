const LoginForm = {
  template: '#tpl-login',
  props: {
    users: { type: Array, required: true }
  },
  data() {
    return {
      email: '',
      password: '',
      errorMsg: ''
    };
  },
  methods: {
    login() {
      const userObj = this.users.find(u => u.email === this.email && u.password === this.password);
      if (userObj) {
        this.errorMsg = '';
        this.$emit('login-success', userObj);
      } else {
        this.errorMsg = 'Email atau password yang Anda masukkan salah.';
      }
    },
    forgotPassword() {
      alert("Fitur Lupa Password belum diimplementasikan pada versi mockup ini.");
    },
    register() {
      alert("Pendaftaran belum tersedia. Silakan gunakan akun dummy (rina@ut.ac.id / rina123).");
    }
  }
};
