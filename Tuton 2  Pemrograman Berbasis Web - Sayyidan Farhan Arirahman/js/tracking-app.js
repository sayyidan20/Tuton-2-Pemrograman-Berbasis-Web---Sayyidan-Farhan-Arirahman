new Vue({
  el: '#appTracking',
  data: function(){
    return {
      pengirimanList: DATA.pengirimanList,
      paket: DATA.paket,
      tracking: Object.assign({}, DATA.tracking),
      form: { nim:'', nama:'', ekspedisi:'', paket:'', tanggalKirim:'', total:0 },
      doList: []
    }
  },
  computed: {
    selectedPaket: function(){
      if(!this.form.paket) return null;
      return this.paket.find(p => p.kode === this.form.paket) || null;
    }
  },
  methods: {
    formatCurrency: function(v){ return 'Rp ' + (v||0).toLocaleString(); },
    onPaketChange: function(){ 
      if(this.selectedPaket) this.form.total = this.selectedPaket.harga; else this.form.total = 0;
    },
    genNextDO: function(){
      var year = new Date().getFullYear();
      var prefix = 'DO' + year + '-';
      var seq = 0;
      var keys = Object.keys(this.tracking).concat(this.doList.map(d=>d.nomor));
      keys.forEach(k => {
        if(k.startsWith('DO' + year)){
          var parts = k.split('-');
          if(parts.length>1){
            var n = parseInt(parts[1],10);
            if(!isNaN(n) && n>seq) seq = n;
          }
        }
      });
      seq += 1;
      return prefix + String(seq).padStart(4,'0');
    },
    addDO: function(){
      if(!this.form.nim || !this.form.nama){ alert('Isi NIM dan Nama'); return; }
      var nomor = this.genNextDO();
      var payload = {
        nomor: nomor,
        nim: this.form.nim,
        nama: this.form.nama,
        ekspedisi: this.form.ekspedisi,
        paket: this.form.paket,
        tanggalKirim: this.form.tanggalKirim || new Date().toISOString().slice(0,10),
        total: this.form.total
      };
      this.doList.push(payload);
      this.tracking[nomor] = { nim: payload.nim, nama: payload.nama, paket: payload.paket, status:'Dibuat', ekspedisi: payload.ekspedisi, tanggalKirim: payload.tanggalKirim, total: payload.total, perjalanan: [] };
      this.form = { nim:'', nama:'', ekspedisi:'', paket:'', tanggalKirim:'', total:0 };
    }
  },
  mounted: function(){
    this.doList = Object.keys(this.tracking).map(k => {
      var t = this.tracking[k];
      return { nomor: k, nim: t.nim, nama: t.nama, paket: t.paket, ekspedisi: t.ekspedisi, tanggalKirim: t.tanggalKirim, total: t.total };
    });
  }
});