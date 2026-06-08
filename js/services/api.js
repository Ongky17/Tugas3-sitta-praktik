const apiService = {
  async fetchData() {
    try {
      const response = await fetch('./data/dataBahanAjar.json');
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Fetch error:', error);
      return null;
    }
  }
};
