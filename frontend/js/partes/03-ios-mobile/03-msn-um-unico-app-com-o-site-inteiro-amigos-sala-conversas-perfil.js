// MSN = um único app com o site inteiro (amigos, sala, conversas, perfil, configurações)
add(dock,'chat',()=>{if(room())app.dataset.mobileView='msn'});
['files','wmp','gal'].forEach(id=>add(dock,id));
const X=A();if(X){icon(grid,'Contatos',X.usersIcon,()=>X.openContacts());icon(grid,'Configurações',X.gearIcon,()=>X.openG())}
['paint','cal','calc','note','snake','dama','xad','sol','trash'].forEach(id=>add(grid,id));

