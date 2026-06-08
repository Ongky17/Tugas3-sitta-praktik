const { createApp, ref, onMounted } = Vue;

const app = createApp({
  setup() {
    const isLoggedIn = ref(false);
    const currentUser = ref(null);
    const currentTab = ref('dashboard'); // 'dashboard' | 'stok' | 'tracking' | 'order'
    
    // State Collections
    const stok = ref([]);
    const upbjjList = ref([]);
    const kategoriList = ref([]);
    const pengirimanList = ref([]);
    const paketList = ref([]);
    const tracking = ref({});
    const penggunaList = ref([]);

    // References to child components and modals
    const deleteModal = ref(null);
    const itemToDelete = ref(null);

    // Initial Data Fetching
    onMounted(async () => {
      const data = await apiService.fetchData();
      if (data) {
        stok.value = data.stok || [];
        upbjjList.value = data.upbjjList || [];
        kategoriList.value = data.kategoriList || [];
        pengirimanList.value = data.pengirimanList || [];
        paketList.value = data.paket || [];
        tracking.value = data.tracking || {};
        penggunaList.value = data.pengguna || [];
      }
    });

    // --- Methods for Auth ---
    const handleLogin = (user) => {
      currentUser.value = user;
      isLoggedIn.value = true;
      currentTab.value = 'dashboard'; 
    };

    const handleLogout = () => {
      currentUser.value = null;
      isLoggedIn.value = false;
      currentTab.value = 'dashboard';
    };

    // --- Methods for Stock ---
    const handleAddStok = (newItem) => {
      stok.value.push(newItem);
    };

    const handleUpdateStok = (updatedItem) => {
      const index = stok.value.findIndex(i => i.kode === updatedItem.kode);
      if (index !== -1) {
        stok.value[index] = updatedItem;
      }
    };

    const requestDeleteStok = async (kode) => {
      itemToDelete.value = kode;
      if (deleteModal.value) {
        const confirmed = await deleteModal.value.show();
        if (confirmed) {
          stok.value = stok.value.filter(i => i.kode !== kode);
          itemToDelete.value = null;
        }
      } else {
        if(confirm("Yakin ingin menghapus?")) {
           stok.value = stok.value.filter(i => i.kode !== kode);
        }
      }
    };

    // --- Methods for Order/Tracking ---
    const handleCreateDO = (newOrder) => {
      tracking.value[newOrder.nomorDO] = newOrder;
      currentTab.value = 'tracking';
    };

    return {
      isLoggedIn, currentUser, penggunaList,
      handleLogin, handleLogout,
      currentTab,
      stok, upbjjList, kategoriList, pengirimanList, paketList, tracking,
      deleteModal, itemToDelete,
      handleAddStok, handleUpdateStok, requestDeleteStok,
      handleCreateDO
    };
  }
});

// Component Registrations
app.component('app-dashboard', AppDashboard);
app.component('login-form', LoginForm);
app.component('status-badge', StatusBadge);
app.component('app-modal', AppModal);
app.component('ba-stock-table', StockTable);
app.component('do-tracking', DoTracking);
app.component('order-form', OrderForm);
