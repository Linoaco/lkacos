/* =========================================================
   LK Aços: reserva de mídias
   Se uma foto, logo ou o catálogo não existir na pasta do site
   (ex.: o lk-acos-midias.zip ainda não foi extraído), carrega a
   mesma mídia do endereço original no Wix. Quando as pastas
   fotos/, imagens/ e pdf/ estiverem completas, este arquivo pode
   ser removido.
   ========================================================= */
(function () {
  'use strict';
  var MAP = {
 "imagens/marca/logo-lk-acos-site-antigo.png": "https://static.wixstatic.com/media/8e5bcd_f6fd2927b2b842f7bcedbaf0ce117e7a~mv2.png",
 "fotos/institucional/banner-home-site-antigo.jpg": "https://static.wixstatic.com/media/8e5bcd_02835ca30137440fb237c8dd047a7328~mv2.jpg",
 "fotos/institucional/institucional-03.png": "https://static.wixstatic.com/media/8e5bcd_c3afc92cb4ba4482a9025fd7bef8512c~mv2.png",
 "fotos/institucional/institucional-04.png": "https://static.wixstatic.com/media/8e5bcd_56615916cb8c4b5f908fd72af2a1f420~mv2.png",
 "fotos/institucional/institucional-05.png": "https://static.wixstatic.com/media/8e5bcd_76ad79eeed4143b78a191784dbb2c50f~mv2.png",
 "fotos/institucional/institucional-06.png": "https://static.wixstatic.com/media/8e5bcd_026ea2b77aab42f189319ea77eba164e~mv2.png",
 "fotos/institucional/institucional-07.png": "https://static.wixstatic.com/media/8e5bcd_30fc5dc3a7c04332b8824cd199833227~mv2.png",
 "fotos/institucional/institucional-08.jpg": "https://static.wixstatic.com/media/8e5bcd_56d349968fd34351bed2869fa5ed051d~mv2.jpg",
 "fotos/institucional/institucional-09.jpg": "https://static.wixstatic.com/media/8e5bcd_cd1edfb06d3f4ac3a6a8f869351c2ddf~mv2.jpg",
 "fotos/institucional/institucional-10.jpg": "https://static.wixstatic.com/media/8e5bcd_1454dbfbd9974ef08d6dc5955f475f2d~mv2.jpg",
 "fotos/institucional/institucional-11.jpg": "https://static.wixstatic.com/media/8e5bcd_4aff6c6d6c4643ec8aa73e5b586f620d~mv2.jpg",
 "fotos/institucional/institucional-12.png": "https://static.wixstatic.com/media/8e5bcd_8c3b1c0a754540418460765df8bc1edf~mv2.png",
 "fotos/institucional/institucional-13.jpg": "https://static.wixstatic.com/media/8e5bcd_dde531c62bc04e1a8bd8e61a2ef2c5b4~mv2.jpg",
 "fotos/institucional/institucional-14.jpg": "https://static.wixstatic.com/media/8e5bcd_7d92737511d342e7ab2fd3a2acf7ce79~mv2.jpg",
 "fotos/institucional/mockup-catalogo.png": "https://static.wixstatic.com/media/8e5bcd_0de41db341ef41eeafbea93e9cb2e98c~mv2.png",
 "fotos/acos-planos/acos-planos-01.jpg": "https://static.wixstatic.com/media/8e5bcd_7d296a09760a424abd7b112396292afb~mv2.jpg",
 "fotos/acos-planos/acos-planos-02.jpg": "https://static.wixstatic.com/media/8e5bcd_afafc1603502448d96ecff9b455a8a1d~mv2.jpg",
 "fotos/acos-planos/acos-planos-03.jpg": "https://static.wixstatic.com/media/8e5bcd_ceaae670e05c49f58d4be9ab5da0d866~mv2.jpg",
 "fotos/acos-planos/acos-planos-04.jpg": "https://static.wixstatic.com/media/8e5bcd_ea82169dab1a4aaf9175a1439433a642~mv2.jpg",
 "fotos/acos-planos/acos-planos-05.jpg": "https://static.wixstatic.com/media/8e5bcd_601ab88daca34d5ba4e3d89ef0cf5ed1~mv2.jpg",
 "fotos/acos-planos/acos-planos-06.jpg": "https://static.wixstatic.com/media/8e5bcd_c9bb9b957e2141679a214a44be2888a8~mv2.jpg",
 "fotos/acos-planos/acos-planos-07.jpg": "https://static.wixstatic.com/media/8e5bcd_3a9858a21bba4238b28ddb2dfc33948a~mv2.jpg",
 "fotos/acos-planos/acos-planos-08.jpg": "https://static.wixstatic.com/media/8e5bcd_1645d0ae05b14d7ea57f98ed8f9c0005~mv2.jpg",
 "fotos/acos-planos/acos-planos-09.png": "https://static.wixstatic.com/media/8e5bcd_b450f63e2ac74c4c93acd9795360ec71~mv2.png",
 "fotos/vigas/vigas-01.png": "https://static.wixstatic.com/media/8e5bcd_1220a6cc1ff34b398b41f89a37b408c0~mv2.png",
 "fotos/vigas/vigas-02.png": "https://static.wixstatic.com/media/8e5bcd_7911978c1bc24952a7a35187ef8747ed~mv2.png",
 "fotos/vigas/vigas-03.jpg": "https://static.wixstatic.com/media/8e5bcd_895b29d701bc4499a7a33c3f48436f2c~mv2.jpg",
 "fotos/vigas/vigas-04.jpg": "https://static.wixstatic.com/media/8e5bcd_ff22ebf7b66347879a68186b2282ecbb~mv2.jpg",
 "fotos/vigas/vigas-05.jpg": "https://static.wixstatic.com/media/8e5bcd_b912e2fe866a477396eda8c321e9fdaf~mv2.jpg",
 "fotos/vigas/vigas-06.jpg": "https://static.wixstatic.com/media/8e5bcd_bc965b3e73e84ae89d8885c035e61d67~mv2.jpg",
 "fotos/vigas/vigas-07.jpg": "https://static.wixstatic.com/media/8e5bcd_a34c304910bd46a8b77a0276a7931e6a~mv2.jpg",
 "fotos/vigas/vigas-08.jpg": "https://static.wixstatic.com/media/8e5bcd_e73a6906ab9a47dfac7668b1bd1abf4d~mv2.jpg",
 "fotos/vigas/vigas-09.png": "https://static.wixstatic.com/media/8e5bcd_897f434121f14224a1ea6f3a5218e17c~mv2.png",
 "fotos/perfis-e-barras/perfis-e-barras-01.png": "https://static.wixstatic.com/media/8e5bcd_7691188e4f814195ace68bf0206d4067~mv2.png",
 "fotos/perfis-e-barras/perfis-e-barras-02.jpg": "https://static.wixstatic.com/media/8e5bcd_326a1eaa65624b6480bce0d8eb1cf737~mv2.jpg",
 "fotos/perfis-e-barras/perfis-e-barras-03.jpg": "https://static.wixstatic.com/media/8e5bcd_591fb842187a4069ab57cd1162a2e187~mv2.jpg",
 "fotos/perfis-e-barras/perfis-e-barras-04.jpg": "https://static.wixstatic.com/media/8e5bcd_49cd2e9ffcec46e6864fe84f0c0f65cd~mv2.jpg",
 "fotos/perfis-e-barras/perfis-e-barras-05.jpg": "https://static.wixstatic.com/media/8e5bcd_3c245b9947f44c9da981933ba73b6ce6~mv2.jpg",
 "fotos/perfis-e-barras/perfis-e-barras-06.jpg": "https://static.wixstatic.com/media/8e5bcd_a9fe760a6fa34f85b2489a95f7d301e6~mv2.jpg",
 "fotos/perfis-e-barras/perfis-e-barras-07.jpg": "https://static.wixstatic.com/media/8e5bcd_e979161e5dc644f39dad1fd80262b109~mv2.jpg",
 "fotos/perfis-e-barras/perfis-e-barras-08.jpg": "https://static.wixstatic.com/media/8e5bcd_bc512779e83e40d2a1b08b8ccbb50c9f~mv2.jpg",
 "fotos/perfis-e-barras/perfis-e-barras-09.jpg": "https://static.wixstatic.com/media/8e5bcd_5d2eb070c51f4a83b2c7a4ff0c5fcc34~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-01.png": "https://static.wixstatic.com/media/8e5bcd_e4fe75b610174f2b9cfe310ef5f020ad~mv2.png",
 "fotos/tubos-metalicos/tubos-metalicos-02.jpg": "https://static.wixstatic.com/media/8e5bcd_5fee30b81ba048b680696220e7ab3bb6~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-03.jpg": "https://static.wixstatic.com/media/8e5bcd_08c4c8892f8e41059282994139874bb1~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-04.jpg": "https://static.wixstatic.com/media/8e5bcd_9272d4ed419c4be3ac110a7a04adbc68~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-05.jpg": "https://static.wixstatic.com/media/8e5bcd_74752597aa424158a7c10df7b6cc5cc7~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-06.jpg": "https://static.wixstatic.com/media/8e5bcd_932b0c03d9284b059023523854ce76e1~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-07.jpg": "https://static.wixstatic.com/media/8e5bcd_81be9c96adf04427ab47a350fcb77c71~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-08.jpg": "https://static.wixstatic.com/media/8e5bcd_b9915f8021bc46eb89ab50d5754a304e~mv2.jpg",
 "fotos/tubos-metalicos/tubos-metalicos-09.jpg": "https://static.wixstatic.com/media/8e5bcd_e93ba7d5f53e40a39f691cb4962f7be4~mv2.jpg",
 "fotos/telhas/telhas-01.jpg": "https://static.wixstatic.com/media/8e5bcd_15724e36976845d481feda040b81e491~mv2.jpg",
 "fotos/telhas/telhas-02.jpg": "https://static.wixstatic.com/media/8e5bcd_840994de23ff4dc9a2a4fd2e3a7c02e5~mv2.jpg",
 "fotos/telhas/telhas-03.jpg": "https://static.wixstatic.com/media/8e5bcd_14a4513cf69243d4b4fce80dff193bfe~mv2.jpg",
 "fotos/telhas/telhas-04.jpg": "https://static.wixstatic.com/media/8e5bcd_076aa3d2a0854c93a903e3f4f25f1181~mv2.jpg",
 "fotos/telhas/telhas-05.jpg": "https://static.wixstatic.com/media/8e5bcd_41ab32e280b046cbbbbc29b33ddb33e0~mv2.jpg",
 "fotos/telhas/telhas-06.jpg": "https://static.wixstatic.com/media/8e5bcd_1b583eee0df549a3ae3004916bff8f69~mv2.jpg",
 "fotos/telhas/telhas-07.jpg": "https://static.wixstatic.com/media/8e5bcd_9f153b801dad4066be4ea18356afa87b~mv2.jpg",
 "fotos/telhas/telhas-08.jpg": "https://static.wixstatic.com/media/8e5bcd_4640845db5644636bd2235b0d9791ba3~mv2.jpg",
 "fotos/telhas/telhas-09.png": "https://static.wixstatic.com/media/8e5bcd_d634265afdb74de8b4d87a1365ecc4a2~mv2.png",
 "fotos/grade-piso/grade-piso-01.jpg": "https://static.wixstatic.com/media/8e5bcd_a53968ce6002494ab9a622ff4b527069~mv2.jpg",
 "fotos/grade-piso/grade-piso-02.jpg": "https://static.wixstatic.com/media/8e5bcd_53c3c9a1c91a4887adaee10e62172175~mv2.jpg",
 "fotos/grade-piso/grade-piso-03.jpg": "https://static.wixstatic.com/media/8e5bcd_f779ad795c4b4acba6fe1ad783be919e~mv2.jpg",
 "fotos/grade-piso/grade-piso-04.jpg": "https://static.wixstatic.com/media/8e5bcd_564f73fda13947e98ffad4783696c58f~mv2.jpg",
 "fotos/grade-piso/grade-piso-05.jpg": "https://static.wixstatic.com/media/8e5bcd_b98f3b42ff3f4a83908418ce427c4fd7~mv2.jpg",
 "fotos/grade-piso/grade-piso-06.png": "https://static.wixstatic.com/media/8e5bcd_76fbebb5d02f4e5c9791db62ff1ad6d1~mv2.png",
 "fotos/estruturas-metalicas/estruturas-metalicas-01.jpg": "https://static.wixstatic.com/media/8e5bcd_bb6b128ff41846469d200a4b175bfbef~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-02.jpg": "https://static.wixstatic.com/media/8e5bcd_4eeeff290bf14ceaa311c2f5196d6a63~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-03.jpg": "https://static.wixstatic.com/media/8e5bcd_58262d26595845689796b85ad830581e~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-04.jpg": "https://static.wixstatic.com/media/8e5bcd_283e0c58624840ef89bba39ca8014b02~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-05.jpg": "https://static.wixstatic.com/media/8e5bcd_9560e37305d5428185c388901376146f~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-06.jpg": "https://static.wixstatic.com/media/8e5bcd_d3e59fa18f3b47b6b47b7d6423697a51~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-07.jpg": "https://static.wixstatic.com/media/8e5bcd_95ab5be231ea4e779e6edcbe68e94ba0~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-08.jpg": "https://static.wixstatic.com/media/8e5bcd_0c35fb8a76ea4bfe8e28955b65f2bfd7~mv2.jpg",
 "fotos/estruturas-metalicas/estruturas-metalicas-09.png": "https://static.wixstatic.com/media/8e5bcd_744cf64422b04a64bc6195c1c3154733~mv2.png",
 "imagens/marca/logo-lk-acos.png": "https://static.wixstatic.com/media/8e5bcd_b0772430215346459cb1ca607fa959e3~mv2.png",
 "fotos/site-atual/banner-home-site-atual.jpg": "https://static.wixstatic.com/media/8e5bcd_c53e42bc6d4d43b8af7486ccf4d04f9a~mv2.jpg",
 "fotos/site-atual/site-atual-03.png": "https://static.wixstatic.com/media/8e5bcd_ea07f796430f4db4820f4129f52d46b8~mv2.png",
 "fotos/site-atual/site-atual-04.jpg": "https://static.wixstatic.com/media/8e5bcd_f5e69c95103e4f9ea160979656bba76f~mv2.jpg",
 "fotos/site-atual/site-atual-05.jpg": "https://static.wixstatic.com/media/8e5bcd_a1dad1199de54a678165276ec77ea361~mv2.jpg",
 "fotos/site-atual/site-atual-06.jpg": "https://static.wixstatic.com/media/8e5bcd_557ccbc2dc1b4b5b8ca06de0c7f1288b~mv2.jpg",
 "fotos/site-atual/site-atual-07.jpg": "https://static.wixstatic.com/media/8e5bcd_3ef46557c4d74a99ad476f86e3748095~mv2.jpg",
 "fotos/site-atual/site-atual-08.png": "https://static.wixstatic.com/media/8e5bcd_358c127d53f7465daefbcc2805626514~mv2.png",
 "fotos/site-atual/site-atual-09.jpg": "https://static.wixstatic.com/media/8e5bcd_6b9118442d12400da8e23e8ac3a8e8f3~mv2.jpg",
 "fotos/site-atual/site-atual-10.png": "https://static.wixstatic.com/media/8e5bcd_2271dc69a529402ea1e5203392993995~mv2.png",
 "fotos/site-atual/site-atual-11.jpg": "https://static.wixstatic.com/media/8e5bcd_0273c6c0690a4079a2d8d188fedba0da~mv2.jpg",
 "fotos/site-atual/site-atual-12.jpg": "https://static.wixstatic.com/media/8e5bcd_f99c262209c44c72ba8252dc6c850434~mv2.jpg",
 "fotos/site-atual/site-atual-13.jpg": "https://static.wixstatic.com/media/8e5bcd_c8c302a39cb44ca8a6048bb09ecad539~mv2.jpg",
 "fotos/site-atual/site-atual-14.jpg": "https://static.wixstatic.com/media/8e5bcd_f99f855c317e44069b03ada88fac2894~mv2.jpg",
 "fotos/site-atual/site-atual-15.jpg": "https://static.wixstatic.com/media/8e5bcd_4b4bd681d37c413ebefffe1731698fc5~mv2.jpg",
 "fotos/site-atual/site-atual-16.jpg": "https://static.wixstatic.com/media/8e5bcd_45b63b64e821430e84435d31161530bb~mv2.jpg",
 "fotos/site-atual/site-atual-17.jpg": "https://static.wixstatic.com/media/8e5bcd_fabd92eec0024b42a8dcfecc80604489~mv2.jpg",
 "fotos/site-atual/site-atual-18.jpg": "https://static.wixstatic.com/media/8e5bcd_17d529bd98b04c6589cdfb827c0565b6~mv2.jpg",
 "fotos/site-atual/site-atual-19.jpg": "https://static.wixstatic.com/media/8e5bcd_efa169ff7de443bead588010a8472204~mv2.jpg",
 "fotos/site-atual/site-atual-20.jpg": "https://static.wixstatic.com/media/8e5bcd_d1d688be8449400caeea376a6b55148e~mv2.jpg",
 "fotos/site-atual/site-atual-21.jpg": "https://static.wixstatic.com/media/8e5bcd_ed03f67d23c147729771bb1b62c1228a~mv2.jpg",
 "fotos/site-atual/site-atual-22.jpg": "https://static.wixstatic.com/media/8e5bcd_fff5f068361e40c193faf583c926a191~mv2.jpg",
 "fotos/site-atual/site-atual-23.png": "https://static.wixstatic.com/media/8e5bcd_a1a989cd17cf4078a18bcee77bb1c632~mv2.png",
 "fotos/site-atual/site-atual-24.png": "https://static.wixstatic.com/media/8e5bcd_783e3864a1b8438d8e018bdb93f7b0c7~mv2.png",
 "pdf/catalogo-lk-acos.pdf": "https://2ca5150e-2e48-4e0a-a275-32698f8b1a0f.filesusr.com/ugd/8e5bcd_f84f6dbc59e94ad2a4cfdbad93d2ae6e.pdf"
};
  function key(url) {
    if (!url) return null;
    var u = decodeURI(String(url)).split('?')[0];
    for (var k in MAP) { if (u.slice(-k.length) === k) return k; }
    return null;
  }
  window.LK_MIDIA_ONLINE = function (path) { var k = key(path); return k ? MAP[k] : path; };

  /* Imagens (inclusive as criadas depois, como as da galeria) */
  document.addEventListener('error', function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'IMG' || el.dataset.lkFallback) return;
    var k = key(el.getAttribute('src'));
    if (k) { el.dataset.lkFallback = '1'; el.src = MAP[k]; }
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    /* Fundo do banner principal */
    var bg = document.querySelector('.hero__bg');
    if (bg) {
      var local = 'fotos/institucional/banner-home-site-antigo.jpg', t = new Image();
      t.onerror = function () { bg.style.backgroundImage = 'url("' + MAP[local] + '")'; };
      t.src = local;
    }
    /* Catálogo em PDF */
    var links = document.querySelectorAll('a[href$="catalogo-lk-acos.pdf"]');
    if (links.length) {
      var swap = function () { for (var i = 0; i < links.length; i++) links[i].href = MAP['pdf/catalogo-lk-acos.pdf']; };
      if (location.protocol === 'file:') swap();
      else fetch('pdf/catalogo-lk-acos.pdf', { method: 'HEAD' }).then(function (r) { if (!r.ok) swap(); }).catch(swap);
    }
  });
})();
