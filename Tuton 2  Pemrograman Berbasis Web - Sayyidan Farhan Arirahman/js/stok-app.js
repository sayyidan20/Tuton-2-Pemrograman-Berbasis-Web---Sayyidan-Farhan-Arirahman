new Vue({
  el: '#app',
  data: function() {
    return {
      upbjjList: DATA.upbjjList,
      kategoriList: DATA.kategoriList,
      stok: JSON.parse(JSON.stringify(DATA.stok)),
      filter: {
        upbjj: '',
        kategori: '',
        reorder: ''
      },
      sort: { by: '', asc: true },
      showAdd: false,
      newItem: { kode:'', judul:'', kategori:'MK Wajib', upbjj:'Jakarta', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' },
      editIndex: null,
      editItem: {}
    }
  },
  computed: {
    processedList: function() {
      var list = this.stok.slice();
      if (this.filter.upbjj) {
        list = list.filter(function(it){ return it.upbjj === this.filter.upbjj }.bind(this));
      }
      if (this.filter.kategori) {
        list = list.filter(function(it){ return it.kategori === this.filter.kategori }.bind(this));
      }
      if (this.filter.reorder === 'belowSafety') {
        list = list.filter(function(it){ return it.qty < it.safety });
      } else if (this.filter.reorder === 'zero') {
        list = list.filter(function(it){ return it.qty === 0 });
      }
      if (this.sort.by) {
        list.sort(function(a,b){
          var key = this.sort.by;
          var va = a[key], vb = b[key];
          if (typeof va === 'string') va = va.toLowerCase();
          if (typeof vb === 'string') vb = vb.toLowerCase();
          if (va < vb) return this.sort.asc ? -1 : 1;
          if (va > vb) return this.sort.asc ? 1 : -1;
          return 0;
        }.bind(this));
      }
      return list;
    }
  },
  methods: {
    formatCurrency: function(v){ return 'Rp ' + (v||0).toLocaleString(); },
    statusText: function(item){
      if (item.qty === 0) return 'Kosong';
      if (item.qty < item.safety) return 'Menipis';
      return 'Aman';
    },
    statusClass: function(item){
      if (item.qty === 0) return 'status-kosong';
      if (item.qty < item.safety) return 'status-menipis';
      return 'status-aman';
    },
    resetFilters: function(){
      this.filter.upbjj = ''; this.filter.kategori = ''; this.filter.reorder = ''; this.sort.by=''; this.sort.asc=true;
    },
    toggleSortOrder: function(){ this.sort.asc = !this.sort.asc; },
    startEdit: function(idx,item){ this.editIndex = idx; this.editItem = Object.assign({}, item); },
    saveEdit: function(idx){ if(this.editIndex===idx){ Vue.set(this.stok, idx, Object.assign({}, this.editItem)); this.editIndex = null; this.editItem = {}; } },
    remove: function(idx){ if(confirm('Hapus item ini?')) this.stok.splice(idx,1); },
    addItem: function(){ 
      if(!this.newItem.kode || !this.newItem.judul){ alert('Kode dan judul wajib'); return; }
      this.stok.push(Object.assign({}, this.newItem));
      this.newItem = { kode:'', judul:'', kategori:'MK Wajib', upbjj:this.upbjjList[0]||'', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' };
      this.showAdd = false;
    }
  },
  watch: {
    'filter.upbjj': function(nv,ov){ 
      if(nv && this.filter.kategori){
        if(this.kategoriList.indexOf(this.filter.kategori)===-1){
          this.filter.kategori = '';
        }
      }
    },
    'filter.kategori': function(nv,ov){ },
    stok: {
      handler: function(n){ },
      deep:true
    }
  }
});