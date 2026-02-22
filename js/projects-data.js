const PROJECTS=[
{id:1,img:"images/proj1.png",cat:"overseas",en:{name:"Residential Flat in Dubai International City",type:"Residential",desc:"High-quality residential flat development in Dubai International City, featuring modern architectural design and comprehensive community amenities."},zh:{name:"迪拜国际城住宅公寓",type:"住宅建筑",desc:"迪拜国际城高品质住宅公寓开发项目，采用现代建筑设计，配备完善的社区配套设施。"}},
{id:2,img:"images/proj2.png",cat:"overseas",en:{name:"Grand Bay Residential Flat in Dubai Business Bay",type:"Residential",desc:"Premium residential flat project located in Dubai Business Bay, one of the most prestigious waterfront developments in the UAE."},zh:{name:"迪拜商业湾Grand Bay住宅公寓",type:"住宅建筑",desc:"位于迪拜商业湾的高端住宅公寓项目，阿联酋最具声望的滨水开发区之一。"}},
{id:3,img:"images/proj3.png",cat:"overseas",en:{name:"Villas for KOC in Kuwait",type:"Residential",desc:"Villa construction project for Kuwait Oil Company (KOC), delivering high-standard residential villas in Kuwait."},zh:{name:"科威特石油公司别墅项目",type:"住宅建筑",desc:"为科威特石油公司（KOC）承建的别墅项目，交付高标准住宅别墅。"}},
{id:4,img:"images/proj4.png",cat:"overseas",en:{name:"La Reserve Residential Flat in Dubai Healthcare City",type:"Residential",desc:"La Reserve luxury residential flat development in Dubai Healthcare City, combining premium living with proximity to world-class medical facilities."},zh:{name:"迪拜医疗城La Reserve住宅公寓",type:"住宅建筑",desc:"迪拜医疗城La Reserve豪华住宅公寓开发项目，将高端居住与世界级医疗设施紧密结合。"}},
{id:5,img:"images/proj5.png",cat:"domestic",en:{name:"Vehicle Components Factory (Tianjin Nankou Investment Company)",type:"Industrial",desc:"Industrial factory construction for Tianjin Nankou Investment Company, specializing in vehicle components manufacturing facilities."},zh:{name:"汽车零部件工厂（天津南口投资公司）",type:"工业建筑",desc:"为天津南口投资公司承建的汽车零部件制造工厂项目。"}},
{id:6,img:"images/proj6.png",cat:"domestic",en:{name:"Nanjing Blue Star Project",type:"Industrial",desc:"Large-scale industrial project for Blue Star Group in Nanjing, involving chemical engineering construction and installation."},zh:{name:"南京蓝星项目",type:"工业建筑",desc:"为蓝星集团在南京承建的大型工业项目，涉及化工工程建设与安装。"}},
{id:7,img:"images/proj7.png",cat:"domestic",en:{name:"ELIOKEM Factory Expansion",type:"Industrial",desc:"Factory expansion project for ELIOKEM, a specialty chemicals manufacturer, including new production facilities and supporting infrastructure."},zh:{name:"ELIOKEM工厂扩建项目",type:"工业建筑",desc:"为特种化学品制造商ELIOKEM承建的工厂扩建项目，包括新建生产设施及配套基础设施。"}},
{id:8,img:"images/proj8.png",cat:"domestic",en:{name:"Lubricating Grease Production Factory, Zhuhai (Royal Dutch Shell)",type:"Industrial",desc:"Construction of lubricating grease production factory in Zhuhai for Royal Dutch Shell, built to international petrochemical industry standards."},zh:{name:"壳牌润滑脂生产工厂（珠海）",type:"工业建筑",desc:"为荷兰皇家壳牌在珠海承建的润滑脂生产工厂，按照国际石化行业标准建设。"}},
{id:9,img:"images/proj9.png",cat:"domestic",en:{name:"Site Road and Civil Engineering, Ningbo (Ningbo Jiangning Chemical)",type:"Civil Engineering",desc:"Site road construction and civil engineering works in Ningbo for Ningbo Jiangning Chemical, including road infrastructure and site preparation."},zh:{name:"宁波江宁化工场地道路及土建工程",type:"土建工程",desc:"为宁波江宁化工承建的场地道路建设及土建工程，包括道路基础设施和场地平整。"}},
{id:10,img:"images/proj10.png",cat:"domestic",en:{name:"Shanxi Lanhua Sci-Tech Venture (200,000 tons Caprolactam Annual Output)",type:"Industrial",desc:"Major industrial installation project for Shanxi Lanhua Sci-Tech Venture with annual caprolactam production capacity of 200,000 tons."},zh:{name:"山西兰花科创己内酰胺项目（年产20万吨）",type:"工业建筑",desc:"山西兰花科创大型工业安装项目，己内酰胺年产能达20万吨。"}},
{id:11,img:"images/proj11.png",cat:"domestic",en:{name:"Ventilation and Air Conditioning Project (Business Center, Plot A, Jixian, Tianjin)",type:"M&E Installation",desc:"Ventilation and air conditioning system installation for the Business Center at Plot A in Jixian District, Tianjin."},zh:{name:"天津蓟县A地块商业中心通风空调工程",type:"机电安装",desc:"天津蓟县A地块商业中心通风空调系统安装工程。"}},
{id:12,img:"images/proj12.png",cat:"domestic",en:{name:"Public Rental House",type:"Residential",desc:"Public rental housing construction project, providing affordable quality housing to meet community residential needs."},zh:{name:"公共租赁住房项目",type:"住宅建筑",desc:"公共租赁住房建设项目，提供经济适用的优质住房，满足社区居住需求。"}},
{id:13,img:"images/proj13.png",cat:"domestic",en:{name:"Tianjin Rubik's Cube Waterpark (2nd Phase)",type:"Commercial",desc:"Second phase construction of Tianjin Rubik's Cube Waterpark, a large-scale recreational and entertainment complex."},zh:{name:"天津魔方水上乐园（二期）",type:"商业建筑",desc:"天津魔方水上乐园二期建设工程，大型休闲娱乐综合体。"}},
{id:14,img:"images/proj14.png",cat:"domestic",en:{name:"Changda Qingxiuyuan Residence",type:"Residential",desc:"Changda Qingxiuyuan residential community development, featuring modern residential buildings with landscaped surroundings."},zh:{name:"长达青秀苑住宅小区",type:"住宅建筑",desc:"长达青秀苑住宅社区开发项目，现代化住宅楼宇配以园林景观。"}},
{id:15,img:"images/proj15.png",cat:"domestic",en:{name:"Jufuyuan Villa Compounds",type:"Residential",desc:"Jufuyuan villa compound development, delivering premium detached and semi-detached villas with high-end finishes."},zh:{name:"聚富园别墅区",type:"住宅建筑",desc:"聚富园别墅区开发项目，建造高端独栋及半独栋别墅。"}},
{id:16,img:"images/proj16.png",cat:"domestic",en:{name:"Boya Residence",type:"Residential",desc:"Boya Residence construction project, a modern residential development with comprehensive community facilities."},zh:{name:"博雅住宅",type:"住宅建筑",desc:"博雅住宅建设项目，现代化住宅开发，配备完善的社区设施。"}},
{id:17,img:"images/proj17.png",cat:"domestic",en:{name:"Juyang Eco-Hotel",type:"Hospitality",desc:"Juyang Eco-Hotel construction project, an environmentally-friendly hospitality development integrating green building technologies."},zh:{name:"聚阳生态酒店",type:"酒店建筑",desc:"聚阳生态酒店建设项目，融合绿色建筑技术的环保型酒店开发。"}}
];

// Detail page renderer
(function(){
  var id=new URLSearchParams(location.search).get('id');
  if(!id)return;
  var p=PROJECTS.find(function(x){return x.id==id});
  if(!p)return;
  var l=localStorage.getItem('ql-lang')||'zh';
  var d=p[l]||p.zh;
  var labels=l==='zh'?{type:'项目类型',cat:'项目分类',back:'\u2190 返回工程案例',domestic:'国内项目',overseas:'海外项目'}:{type:'Type',cat:'Category',back:'\u2190 Back to Projects',domestic:'Domestic',overseas:'Overseas'};
  document.getElementById('detail-img').src=p.img;
  document.getElementById('detail-name').textContent=d.name;
  document.getElementById('detail-crumb').textContent=d.name;
  document.getElementById('detail-title').textContent=d.name;
  document.getElementById('back-link').textContent=labels.back;
  document.title=d.name+' - TQCEC';
  var catLabel=p.cat==='overseas'?labels.overseas:labels.domestic;
  var rows=[[labels.type,d.type],[labels.cat,catLabel]];
  document.getElementById('detail-table').innerHTML=rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('');
  document.getElementById('detail-desc').textContent=d.desc;
})();
