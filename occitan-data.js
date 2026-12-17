const defaultColor = "#ccc";
const dark_gray = "#888";
let numPoems = 0;
const colors = ["red","blue","green","purple","orange"];
let selectedPoets = Array(colors.length).fill(null);
let selectedCluster = null;
let selectedPoems = [];
let selectedPoem = null;
let exact_clusters = true;
let show_poets = true;

const poets = ["461","082","248","434a","242","335","246","167","010","364","080","406","070","437","457","293","389","366","392",
    "282","030","210","434","375","106","323","155","076","016","194","101","330","009","124","029","305","132","074","244","234",
    "355","156","173","097","404","370","225","236","133","096","461a","217","202","047","421","243","183","227","372","266","319",
    "297","154","213","281","063","356","136","205","174","401","349","112","223","427","240","119","192","226","436","443","262",
    "189","377","449","410","027","185","396","249","450","344","310","052","306","197","386","411","315","409","046","416","231",
    "238","289","057","071","353","230","388","129","204","003","304","066","011","184","233","229","201","206","162","142","103",
    "077","109","265","016a","342","558","017","069","065","273","393","075","Glo","339","095","290","456","209","352","034","102",
    "432","371","005","367","150","021","025","407","362","048","180","332","140","058","081","084","350","341","245","087","088",
    "104","415","126","111","446","422","050","272","283","023","420","451","442","381","454","380","121","460","186","182","294",
    "002","235","448","254","309","296","259","285","331","178","379","403","168","165","376","216","433","258","098","042a","043",
    "220","044","138","049","390","054","067","079","083","085","300","115a","1i9","120","405","327","123","134","137","363","139",
    "143","144","145","149","150a","157","257","158","163","166","171","187","193","198","200a","195","429","208","114","359","267",
    "280","320","424","107","292","293a","298","015","141","314","100","302","307","311","312","329","313","326","340","342b","039",
    "343","357","032","441","051","286","365","172","322b","151","369","179","382","384","159","094","391","395","167a","334","397a",
    "398","413a","419","026a","425","338","430","435","440","322a","418","022","001","328","115","361","453","447","007","284","055",
    "006","008","345","092","147","438","019","056","020","012b","459","160","455","177","295","230a","261","358","336","022a","439",
    "263","268","428","190","270","062","276","028","346","084b","569","012","108","200","013","218","128","252","131","053","041",
    "241","325","149a","068","040","026","181","373","031","237","214","458","413","452","414","261a","250","21","203","006a","175a",
    "211","219","012a","256","394","374","308","337","299","444","016b","059","397","269","317","215"];
const poet_names = ["Anonymous","Bertran Carbonel","Guiraut Riquier","Cerveri (Sg)","Giraut de Borneil","Peire Cardenal","Guilhem de l'Olivier",
    "Gaucelm Faidit","Aimeric de Peguilhan","Peire Vidal","Bertran de Born","Raimon de Miraval","Bernart de Ventadour","Sordel","Uc de Saint-Circ","Marcabru",
    "Raimbaut d'Orange","Peirol","Raimbaut de Vaqueiras","Lanfranc Cigala","Arnaut de Mareuil","Guilhem de Berguedan","Cerveri","Pons de Chapteuil","Cadenet",
    "Peire d'Auvergne","Folquet de Marseille","Bertran d'Alamanon","Albertet de Sisteron","Gui d'Ussel","Bonifaci Calvo","Peire Bremon Ricas Novas",
    "Aimeric de Belenoi","Daude de Prades","Arnaut Daniel","Moine de Montaudon","Elias de Barjols","Bertolome Zorzi","Guiraut d'Espagne","Guilhem de Saint-Didier",
    "Peire Raimon de Toulouse","Folquet de Romans","Gausbert de Puicibot","Blacatz","Raimon Jordan","Perdigon","Guilhem de Montanhagol","Guilhem de la Tor",
    "Elias Cairel","Blacasset","Anonymous from Wolfenbüttel manuscript","Guilhem Figueira","Guilhem Ademar","Berenguier de Palazol","Rigaut de Barbezieux","Guiraut de Calanson",
    "Guilhem IX","Guilhem Peire de Cazals","Pistoleta","Joan d'Esteve","Paulet de Marseille","Matfre Ermengau","Folquet de Lunel","Guilhem de Capestany",
    "Rambertino Buvalelli","Bernart Marti","Peire Rogier","Elias d'Ussel","Guilhem Augier Novella","Gavaudan","Raimon Gaucelm","Peire Milon","Cercamon",
    "Guilhem Magret","Rostanh Berenguier","Guiraudo lo Ros","Dauphin d'Auvergne","Gui de Cavaillon","Guilhem de Mur","Simon Doria","Torcafol","Jaufre Rudel",
    "Granet","Pons de la Garda","Uc de la Bachellerie","Raimon de Tors","Arnaut Catalan","Comte de Rodez","Raimon de Castelnou","Guiraut de Salignac","Uc Brunenc",
    "Peire Guilhem de Luserna","Nicolet de Turin","Bernart","Montan","Guigo de Cabanes","Pujol","Raimon Vidal de Besalu","Palais","Raimon de las Salas",
    "Beatritz de Die","Raimon Bistortz","Guilhem Rainol","Guionet","Peire Lunel","Bernart d'Auriac","Bernart de Venzac","Peire Pelissier","Guilhem Raimon de Gironela",
    "Raimbaut","Eble d'Ussel","Guilhem Anelier de Toulouse","Ademar lo Negre","Jaufre de Foixa","Bernart de Rouvenac","Aimeric de Sarlat","Comte de Provence",
    "Guilhem de Saint-Grégoire","Guilhem Raimon","Guilhem","Guilhem de Hautpoul","Garin d'Apchier","Esperdut","Bâtard d'Aragon","Bertran Albaric","Castellosa",
    "Joan d'Aubusson","Alberico da Romano","Peire Espanhol","Raimon Cornet","Alegret","Bernart Tot-lo-Mon","Bernart de Prades","Jordan Bonel","Raimon","Bertran",
    "Found in Glosari by Joan de Castellnou","Peire Duran","Evêque de Clermont","Luquet Gatelus","Uc de Penne","Guilhem des Baux","Peire de la Mula","Arnaut de Tintignac","Bonifaci de Castellane",
    "Savaric de Mauléon","Perseval Doria","Ademar de Rocaficha","Peironet","Ferrarin de Ferrare","Amanieu de la Broquière","Arnaut","Raimon Rigaut","Peire de Valeira",
    "Berenguier de Poizrenger","Comte d'Ampurias","Peire de Bussignac","Enric II, Comte de Rodez","Bernart de la Barta","Bertran de Born, fils","Bertran de Gourdon",
    "Peire de Montalembert","Peire Ermengau","Guiraut de Luc","Bertran de Puget","Bertran de Preissac","Bremon Rascas","Rainaut de Tres Sauzes","Duran Sartre",
    "Cavaire","Troubadour de Villarnaut","Ricau de Tarascon","Berenguier Trobel","Jordan","Lantelm","Alphonse II d'Aragon","Richard Coeur-de-Lion","Uc Catola",
    "Tomier et Palaizin","Ponson","Uc de Mataplana","Pons Santolh","Dante da Majano","Vicomte de Turenne","Comte de Toulouse","Comte de Foix","Marcoat",
    "Ademar Jordan","Guilhem de Salignac","Uc","Isnart d'Entrevennes","At de Mons","Marques","Jacme Mote","Manfredi Lancia","Peire Bremon lo Tort","Comte de Bretagne",
    "Pons d'Ortaffa","Raimon Isarn","Gauceran de Saint-Didier","Gaucelm","Pons Fabre d'Uzès","Guilhem Fabre","Scot","Jacme Grill","Bonafe","Azalais d'Altier",
    "Azalais de Porcairagues","Guilhem d'Hyères","Azar","Engles","Berenguier de Puivert","Raimbaut de Beljoc","Bernart Arnaut d'Armagnac","Bernart Sicart",
    "Bertran d'Aurel","Bertran Folcon d'Avignon","Bertran de Parisot","Miquel de Castillon","Codolet","...","Dalfinet","Raimon Menudet","Peire Basc","Daude de Caylus",
    "Elias Fonsalada","Genin d'Eurre","Peire del Vergt","Enric","Esquileta","Esquilha","Esteve","Faure","Folc","Formit de Perpignan","Isarn Rizol","Fortunier",
    "Garin lo Brun","Gaucelm Estaca","Gausbert","Comtesse de Provence","Gui d'Egletons","Guilhalmet","Guilhelmin","Guibert","Rubaut","Guilhem de Balaruc",
    "Chardon de Croisilles","Peire Trabustal","Joan Lag","Lambert","Paves","Rodrigo","Calega Panzan","Maistre","Marcabru II","Matieu","Albert Malaspina","Envejos",
    "Ozil de Cadars","Bofilh","Mola","Montan Sartre","Olivier de la Mar","Olivier del Temple","Peire de Bergerac","Oste","Peire de Barjac","Peire de Durban",
    "Peire Gauseran","Austorc de Maensac","Peire de Gavaret","Peire Salvatge","Arnaut Plagues","Tomas","Bernado","Lemozi","Peire del Vilar","Gausbert Amiel",
    "Peire (Senyer en Peyres)","Folcon","Pelestort","Comte d'Astarac","Porcier","Prévot de Valence","Frère Mineur","Evêque de Bazas","Raimbaut d'Hyères",
    "Raimon de Rousillon","Gauceran","Peire de la Caravana","Raimon Ermengau","Raimon Escrivan","Rainaut","Reforsat de Trets","Arnaut (de) Carcasses","Rofian",
    "Peire de Courbian","Salh d'Escola","Sifre","Na Tibors","Peire","Reforsat de Forcalquier","Amoros dau Luc","Ademar","Peire de Blai","Clara d'Anduze",
    "Peire d'Ussel","Uc de Manzat","Turc Malec","Aicart del Fossat","Lantelmet d'Aiguillon","Bernart Arnaut de Montcucq","Aenac","Aimeric","Peire Guilhem de Toulouse",
    "Bertran de la Tor","Falcon","Taurel","Alexandre","Bernart Arnaut Sabata","Almois de Castelnou","Alberjat","Vaquier","Frédéric III de Sicile","Uc de Muret",
    "Gormonda de Montpellier","Maria de Ventadour","Guilhem Rainier","Jaufre de Pons","Peire Torat","Peire de Castelnou","Andrian del Palais","Templier","Javare",
    "Joan Miralhas","Rostanh de Mergas","Grimoart Gausmar","Joios de Toulouse","Bernart de la Fon","Jordan de l'Isle-sur-Sorgue","Arnaut de Comminges","Peire Imbert",
    "Jaume II d'Aragó","Anonymous from Leys d'Amors","Alaisina Yselda","Carensa","Guilhelma de Rougiers","Albert","Guilhem Gausmar","Eble de Saignas","Isabella","Elias",
    "Bernart Alanhan","Austorc de Segret","Guiraut","Pierre III d'Aragon","Philippe de Valence","Bernart Tortitz","Austorc d'Aurillac","Arnaut de Brancaléon",
    "Comte de Biandrate","Pomairol","Arnaut Peire d'Agange","Guilhem Uc","Guilhem de Durfort","Uguet","Rainaut","Uc de l'Escura","Rainaut de Pons","Jaufre de Pons",
    "Imbert","...","Guilhem d'Anduze","Aicart","Girart","Guilhem de Biars","Guilhem Godin","Alamanda","Isarn Marques","Raimon d'Avignon","Pons Barba","Motet",
    "Peire de Cols","Matieu de Quercy","Tostemps","Aldric del Vilar","Bernart de Bondelhs","Raimon de Durfort","Joan de Pennes","Paul Lanfranc","Guilhem Evesque"];
let json;
let json_clusters;

function parseData(text) {
    json = Papa.parse(text, {
        header: true,
        dynamicTyping: false,
        skipEmptyLines: true
    });
}

function parseClusters(text) {
    json_clusters = Papa.parse(text, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true
    });
}

fetch('https://elliothanson.com/files/cluster-centers.csv')
    .then(response => response.text())
    .then(result => parseClusters(result))
    .catch(error => console.error('Error:', error));
fetch('https://elliothanson.com/files/data-91.csv')
    .then(response => response.text())
    .then(result => parseData(result))
    .catch(error => console.error('Error:', error))
    .then(init);

function sigmoid(x) {
    return 1/(1+Math.exp(-x));
}

function colorFunction(value) {
    if (value > 1) value = 1;
    if (value < 0) value = 0;
    let colors = [[0,0,255],[255,0,255],[255,0,0]];
    let cutoffs = [0,0.5,1];
    const result = [0,0,0];
    for (let i = 1; i <= cutoffs.length; i++) {
        if (value <= cutoffs[i]) {
            for (let j = 0; j < 3; j++)
                result[j] = Math.floor((1-(value-cutoffs[i-1])/(cutoffs[i]-cutoffs[i-1]))*colors[i-1][j] + (value-cutoffs[i-1])/(cutoffs[i]-cutoffs[i-1])*colors[i][j]);
        return result;
        }
    }
}

function init() {
    // 30
    const dataNorms = json.data.map(poem => Math.log(norm(poem)));
    const dataNormsSorted = [...dataNorms].sort((a, b) => a - b);
    const maxNorm = dataNormsSorted[Math.floor(dataNorms.length-1)];
    const minNorm = dataNormsSorted[Math.floor(dataNorms.length*0.005)];

    const dataX = json.data.map(poem => poem.UMAP1);
    const dataY = json.data.map(poem => poem.UMAP2);
    numPoems = dataX.length;

    const minX = Math.min(...dataX);
    const maxX = Math.max(...dataX);
    const minY = Math.min(...dataY);
    const maxY = Math.max(...dataY);

    const pic = document.getElementById("pic");
    const picPadding = 20;
    const picWidth = pic.width.baseVal.value - picPadding*2;

    for (let i = 0; i < numPoems; i++) {
        const newPoint = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        newPoint.setAttribute("r",3);
        newPoint.setAttribute("fill",defaultColor);
        // const color = colorFunction(sigmoid(dataNorms[i]));
        // const color = colorFunction((dataNorms[i]-minNorm)/(maxNorm-minNorm));
        const color = [204,204,204];
        // const color = colorFunction(dataE[i]);
        newPoint.setAttribute("fill",`rgb(${color[0]},${color[1]},${color[2]})`);
        newPoint.setAttribute("cx",picWidth*(dataX[i]-minX)/(maxX-minX)+picPadding);
        newPoint.setAttribute("cy",picWidth*(dataY[i]-minY)/(maxY-minY)+picPadding);
        newPoint.setAttribute("id","point"+i);
        const title = document.createElementNS("http://www.w3.org/2000/svg","title");
        title.innerHTML = json.data[i].id;
        newPoint.addEventListener("click",()=>{
            showNearestNeighbors(i);
        });
        // newPoint.addEventListener('contextmenu', (event) => {
        //     event.preventDefault();
        //     compare(i);
        // });
        newPoint.appendChild(title);
        pic.appendChild(newPoint);
    }

    // for (let i = 1; i <= 91; i++) {
    //     const newDiv = document.createElement("div");
    //     const newButton = document.createElement("button");
    //     newButton.innerHTML = "Cluster " + i;
    //     newButton.id = "button-cluster" + i;
    //     newButton.classList.add("button");
    //     newButton.addEventListener("click",()=>{
    //         show_cluster(i);
    //     });
    //     newDiv.appendChild(newButton);
    //     document.getElementById("poet-list").appendChild(newDiv);
    // }
    for (let i = 0; i < poets.length; i++) {
        const newDiv = document.createElement("div");
        const newButton = document.createElement("button");
        newButton.innerHTML = poets[i].toString() + ": " + poet_names[i];
        newButton.id = "button" + i;
        newButton.classList.add("button");
        newButton.addEventListener("click",()=>{
            showPoet(i);
        });
        // list all poems by this poet
        const poems = [];
        for (let j = 0; j < json.data.length; j++) {
            if (json.data[j].poet_1 == poets[i] || json.data[j].poet_2 == poets[i] || json.data[j].poet_3 == poets[i] || json.data[j].poet_4 == poets[i]) {
                poems.push(j);
            }
        }
        newButton.addEventListener("mouseenter",()=>{
            show_preview(poems);
        });
        newButton.addEventListener("mouseleave",()=>{
            hide_preview(poems);
        });
        newDiv.appendChild(newButton);
        document.getElementById("poet-list").appendChild(newDiv);
    }

    const textInput = document.getElementById("text-input");
    textInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            const poem = json.data.findIndex(poem => poem.id === textInput.value);
            const poet = poets.indexOf(textInput.value);
            if (poem != -1) {
                showNearestNeighbors(poem);
            } else if (poet != -1) {
                showPoet(poet);
            } else {
                alert("\"" + textInput.value + "\" does not exist. Input should be of form \"242\", \"355,012\", \"101,011a=433,001\", etc.");
            }
            textInput.value = "";
        }
    });

    // document.getElementById("x-axis").addEventListener('change', () => {
    //     update_picture();
    // });
    // document.getElementById("y-axis").addEventListener('change', () => {
    //     update_picture();
    // });
}

function showPoet(poet) {
    selectedCluster = null;

    const poems = [];
    for (let i = 0; i < json.data.length; i++) {
        if (json.data[i].poet_1 == poets[poet] || json.data[i].poet_2 == poets[poet] || json.data[i].poet_3 == poets[poet] || json.data[i].poet_4 == poets[poet]) {
            poems.push(i);
        }
    }
    selectedPoems = poems;
    // if (selectedPoets.includes(poet)) {
        // for (let i of poems) {
        //     const point = document.getElementById("point"+i);
        //     point.setAttribute("fill", defaultColor);
        //     d3.select("#point"+i).lower();
        // }
        // selectedPoets[selectedPoets.indexOf(poet)] = null;
        // const button = document.getElementById("button"+poet)
        // button.classList.remove("selected");
        // button.style.color = "";
        // document.getElementById("header").innerHTML = selectedPoets.filter(x => x !== null).map((x) => '<span style="color:'+colors[selectedPoets.indexOf(x)]+'">'+poets[x]+"</span>").join(", ");
    // } else if (selectedPoets.includes(null)) {
    if (selectedPoets[0] != null) {
        for (let i of poems) {
            const point = document.getElementById("point"+i);
            point.setAttribute("fill", defaultColor);
            d3.select("#point"+i).lower();
        }
        const button = document.getElementById("button"+selectedPoets[0])
        button.classList.remove("selected");
        button.style.color = "";
        // document.getElementById("header").innerHTML = selectedPoets.filter(x => x !== null).map((x) => '<span style="color:'+colors[selectedPoets.indexOf(x)]+'">'+poets[x]+"</span>").join(", ");
        selectedPoets[0] = null;
    }

    const body = document.getElementById("body");
    // body.style.position = "absolute";
    body.replaceChildren(body.firstElementChild);
    if (selectedPoets.every(val => val === null)) {
        for (let i = 0; i < numPoems; i++) {
            const point = document.getElementById("point"+i);
            point.setAttribute("fill", defaultColor);
        }
    }
    let index = 0;
    // while (selectedPoets[index] != null) index++;
    selectedPoets[index] = poet;
    for (let i of poems) {
        const point = document.getElementById("point"+i);
        point.setAttribute("fill", colors[index]);
        d3.select("#point"+i).raise();
    }
    if (show_poets) {
        const button = document.getElementById("button"+poet);
        button.classList.add("selected");
        // button.style.color = colors[index];
    }
    document.getElementById("header").innerHTML = poets[poet] + ": " + poet_names[poet];
    // document.getElementById("header").innerHTML = selectedPoets.filter(x => x !== null).map((x) => '<span style="color:'+colors[selectedPoets.indexOf(x)]+'">'+poets[x]+"</span>").join(", ");
    if (index == 0) {
        let clusters = [];
        for (let i of poems) {
            clusters.push(json.data[i]["cluster"]);
        }
        const tally = clusters.reduce((accumulator, cur) => {
            accumulator[cur] = (accumulator[cur] || 0) + 1;
            return accumulator;
        }, {});
        const tally_array = Object.entries(tally).sort((a, b) => b[1] - a[1]);
        
        const body = document.getElementById("body");
        for (let i = 0; i < tally_array.length; i++) {
            const p = document.createElement("span");
            p.innerHTML = "Cluster " + tally_array[i][0] + ": " + tally_array[i][1];
            p.classList.add("neighbor");
            p.addEventListener("click", () => show_cluster(Number(tally_array[i][0])));
            p.addEventListener("mouseenter", () => {
                for (let j = 0; j < numPoems; j++) {
                    if (json.data[j]["cluster"] == Number(tally_array[i][0])) {
                        document.getElementById("point"+j).setAttribute("fill","black");
                        d3.select("#point"+j).raise();
                    }
                }
            });
            p.addEventListener("mouseleave", () => {
                for (let j = 0; j < numPoems; j++) {
                    if (json.data[j]["cluster"] == tally_array[i][0]) {
                        if (json.data[j]["poet_1"] == poets[poet] || json.data[j]["poet_2"] == poets[poet] || json.data[j]["poet_3"] == poets[poet] || json.data[j]["poet_4"] == poets[poet]) {
                            document.getElementById("point"+j).setAttribute("fill","red");
                            d3.select("#point"+j).raise();
                        } else {
                            document.getElementById("point"+j).setAttribute("fill",defaultColor);
                        }
                    }
                }
                for (let j of poems) {
                    d3.select("#point"+j).raise();
                }
            });
            body.appendChild(p);
            body.appendChild(document.createElement("br"));

            const list = document.createElement("span");
            let count = 0;
            for (let poem of poems) {
                if (json.data[poem]["cluster"] == tally_array[i][0]) {
                    if (count != 0) {
                        list.append(", ");
                        // if (count % 5 == 0)
                            // list.appendChild(document.createElement("br"));
                    }
                    const poem_link = document.createElement("span");
                    poem_link.innerHTML = json.data[poem]["id"];
                    poem_link.classList.add("neighbor");
                    poem_link.addEventListener("click", () => showNearestNeighbors(poem));
                    poem_link.addEventListener("mouseenter", () => {
                        document.getElementById("point"+poem).setAttribute("fill","black");
                        d3.select("#point"+poem).raise();
                    });
                    poem_link.addEventListener("mouseleave", () => {
                        document.getElementById("point"+poem).setAttribute("fill","red");
                    });
                    list.appendChild(poem_link);
                    count++;
                }
            }
            body.appendChild(list);
            body.appendChild(document.createElement("br"));
            body.appendChild(document.createElement("br"));
        }
    }
    // } else {
    //     alert("There are no unused colors.");
    // }
}

const sq = x => x*x;

function distance(a,b) {
    let result = 0;
    for (let i = 1; i <= 30; i++) {
        result += sq(a["DM"+i.toString()]-b["DM"+i.toString()]);
    }
    return result;
}

function norm(a) {
    let result = 0;
    for (let i = 1; i <= 30; i++) {
        result += sq(a["DM"+i.toString()]);
    }
    return result;
}

// function coords_of_least_variance(a,b) {
//     const result = [];
//     const coord_variances = [];
//     for (let i = 1; i <= 30; i++) {
//         coord_variances.push(sq(a["DM"+i.toString()]-b["DM"+i.toString()]));
//     }
//     const total_variance = coord_variances.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
//     for (let i = 1; i <= 30; i++) {
//         if (coord_variances[i-1]/total_variance < 0.0005) {
//             result.push(i);
//         }
//     }
//     return result;
// }

function showNearestNeighbors(x) {
    const selected = [...document.getElementsByClassName("selected")];
    for (let e of selected) {
        e.classList.remove("selected");
        e.style.color = "";
    }
    selectedPoets.fill(null);
    selectedCluster = null;
    for (let i = 0; i < numPoems; i++) {
        const point = document.getElementById("point"+i);
        point.setAttribute("fill", defaultColor);
    }
    selectedPoems = [x];

    const distances = json.data.map(poem => distance(json.data[x],poem));
    let neighbors = [...Array(distances.length).keys()];
    neighbors.sort(function(a, b){return distances[a] - distances[b]});

    // add header
    const header = document.getElementById("header");
    header.innerHTML = json.data[x].id + " (";
    const to_poet = document.createElement("span");
    to_poet.classList.add("neighbor");
    to_poet.innerHTML = "to poet";
    const poet = poets.indexOf(json.data[x]["poet_1"].toString());
    to_poet.addEventListener("click", () => showPoet(poet));
    to_poet.addEventListener("mouseenter", () => {
        for (let j = 0; j < numPoems; j++) {
            if ((json.data[j]["poet_1"] == poets[poet] || json.data[j]["poet_2"] == poets[poet] || json.data[j]["poet_3"] == poets[poet] || json.data[j]["poet_4"] == poets[poet]) && j != x) {
                document.getElementById("point"+j).setAttribute("fill","black");
                d3.select("#point"+j).raise();
            }
        }
        d3.select("#point"+x).raise();
    });
    to_poet.addEventListener("mouseleave", () => {
        for (let j = 0; j < numPoems; j++) {
            if ((json.data[j]["poet_1"] == poets[poet] || json.data[j]["poet_2"] == poets[poet] || json.data[j]["poet_3"] == poets[poet] || json.data[j]["poet_4"] == poets[poet]) && j != x) {
                document.getElementById("point"+j).setAttribute("fill",defaultColor);
            }
        }
    });
    header.appendChild(to_poet);
    header.append(")");

    // link to nearest neighbors
    const body = document.getElementById("body");
    // body.style.position = "fixed";
    const labels = ["Closest: ", "Second closest: ", "Third closest: ", "Fourth closest: ", "Fifth closest: ", "Sixth closest: ", "Seventh closest: ", "Eighth closest: ", "Ninth closest: "];
    body.replaceChildren(body.firstElementChild);
    for (let i = 1; i < 10; i++) {
        const point = document.getElementById("point"+neighbors[i]);
        const p = document.createElement("p");
        p.innerHTML = labels[i-1] + json.data[neighbors[i]].id + "&nbsp;(" + distances[neighbors[i]].toFixed(4) + ")";
        p.addEventListener("click", () => showNearestNeighbors(neighbors[i]));
        p.addEventListener("mouseenter", () => {
            point.setAttribute("fill", "black");
            d3.select("#point"+neighbors[i]).raise();
            d3.select("#point"+x).raise();
        });
        p.addEventListener("mouseleave", () => {
            point.setAttribute("fill", defaultColor);
        });
        p.classList.add("neighbor");
        body.appendChild(p);
    }
    const point = document.getElementById("point"+x);
    point.setAttribute("fill", "red");
    d3.select("#point"+x).raise();
    
    // nearby clusters
    const cluster_header = document.createElement("h3");
    cluster_header.innerHTML = "Nearby Clusters";
    body.appendChild(cluster_header);
    const cluster_distances = [];
    for (let i = 0; i < 91; i++) {
        let dist = 0;
        for (let k = 0; k < 30; k++) {
            const cluster_data = json_clusters.data.find(item => item.id === i+1);
            dist += sq(cluster_data["DM"+(k+1).toString()]-json.data[x]["DM"+(k+1).toString()]);
        }
        dist = Math.sqrt(dist);
        cluster_distances.push(dist);
    }
    const sorted_clusters = cluster_distances.toSorted();
    const cluster_list = document.createElement("p");
    for (let i = 0; i < 20; i++) {
        const span = document.createElement("span");
        span.classList.add("neighbor");
        const other_cluster = cluster_distances.indexOf(sorted_clusters[i])+1;
        span.innerHTML = other_cluster.toString() + "&nbsp;(" + sorted_clusters[i].toFixed(4) + ")";
        span.addEventListener("click", () => show_cluster(other_cluster));
        span.addEventListener("mouseenter", () => {
            for (let i = 0; i < numPoems; i++) {
                if (json.data[i]["cluster"] == other_cluster && i != x) {
                    document.getElementById("point"+i).setAttribute("fill","black");
                    d3.select("#point"+i).raise();
                }
            }
            d3.select("#point"+x).raise();
        });
        span.addEventListener("mouseleave", () => {
            for (let i = 0; i < numPoems; i++) {
                if (json.data[i]["cluster"] == other_cluster && i != x)
                    document.getElementById("point"+i).setAttribute("fill", defaultColor);
            }
        });
        cluster_list.appendChild(span);
        if (i != 19) cluster_list.append(", ");
        // if (i == 4 || i == 9) cluster_list.appendChild(document.createElement("br"));
    }
    body.appendChild(cluster_list);
}

function showPoem(poem) {
    const body = document.getElementById("body");
    // body.style.position = "fixed";

    const selected = [...document.getElementsByClassName("selected")];
    for (let e of selected) {
        e.classList.remove("selected");
        e.style.color = "";
    }
    for (let i = 0; i < numPoems; i++) {
        const point = document.getElementById("point"+i);
        point.setAttribute("fill", defaultColor);
    }
    const point = document.getElementById("point"+poem);
    point.setAttribute("fill", "red");
    d3.select("#point"+poem).raise();
}

// function update_picture() {
//     const pic = document.getElementById("pic");
//     const picPadding = 20;
//     const picWidth = pic.width.baseVal.value - picPadding*2;

//     const xAxis = document.getElementById("x-axis").value;
//     const yAxis = document.getElementById("y-axis").value;

//     const dataX = (xAxis == "none" || yAxis == "none") ? json.data.map(poem => poem.UMAP1) : json.data.map(poem => poem["DM"+xAxis]);
//     const dataY = (xAxis == "none" || yAxis == "none") ? json.data.map(poem => poem.UMAP2) : json.data.map(poem => poem["DM"+yAxis]);

//     const minX = Math.min(...dataX);
//     const maxX = Math.max(...dataX);
//     const minY = Math.min(...dataY);
//     const maxY = Math.max(...dataY);

//     for (let i = 0; i < json.data.length; i++) {
//         const point = document.getElementById("point"+i);
//         point.setAttribute("cx", picWidth * (dataX[i] - minX) / (maxX - minX) + picPadding);
//         point.setAttribute("cy", picWidth * (dataY[i] - minY) / (maxY - minY) + picPadding);
//     }
// }

// function computePCA(dataset) {
//     // // extract the appropriate data
//     // const dataset = [];
//     // for (let i = 0; i < data.length; i++) {
//     //     dataset.push([]);
//     //     for (let j = 1; j <= 30; j++) {
//     //         dataset[i].push(data[i]["DM"+j.toString()]);
//     //     }
//     // }

//     // standardize data (mu = 0)
//     for (let i = 0; i < dataset.length; i++) {
//         const mean = dataset[i].reduce((accumulator, currentValue) => accumulator + currentValue, 0)/dataset[i].length;
//         dataset[i] = dataset[i].map(x => x - mean);
//     }

//     // calculate the covariance matrix
//     const cov_matrix = [];
//     for (let i = 0; i < dataset.length; i++) {
//         cov_matrix.push([]);
//         for (let j = 0; j < dataset.length; j++) {
//             let cov = 0;
//             for (let k = 0; k < dataset[i].length; k++) {
//                 cov += dataset[i][k]*dataset[j][k];
//             }
//             cov = cov / (dataset[i].length-1);
//             cov_matrix[i].push(cov);
//         }
//     }

//     // calculate the eigensystem and sort the eigenvectors
//     const eigen = math.eigs(cov_matrix);
//     const AT = eigen.eigenvectors.sort((a,b) => b.value-a.value).map(x => x.vector);
//     const A = math.transpose(AT);
//     const invATA = math.inv(math.multiply(AT,A));
//     const P = math.multiply(A, invATA, AT);

// }
// computePCA([[1,0],[1,1]]);

// function compare(y) {
//     const selected = [...document.getElementsByClassName("selected")];
//     for (let e of selected) {
//         e.classList.remove("selected");
//         e.style.color = "";
//     }
//     selectedPoets.fill(null);
//     for (let i = 0; i < numPoems; i++) {
//         const point = document.getElementById("point"+i);
//         point.setAttribute("fill", defaultColor);
//     }

//     const point2 = document.getElementById("point"+y);
//     point2.setAttribute("fill", "blue");
//     d3.select("#point"+y).raise();

//     if (selectedPoem === null) {
//         selectedPoem = y;
//         return;
//     }
//     const x = selectedPoem;

//     document.getElementById("header").innerHTML = "<span style='color:red'>"+json.data[x].id+"</span> and <span style='color:blue'>"+json.data[y].id+"</span>";
//     const body = document.getElementById("body");
//     body.style.position = "absolute";
//     body.replaceChildren(body.firstElementChild);

//     const point1 = document.getElementById("point"+x);
//     point1.setAttribute("fill", "red");
//     d3.select("#point"+x).raise();

//     for (let i = 1; i <= 30; i++) {
//         const p = document.createElement("p");
//         p.innerHTML = i + ": <span style='color:red'>"+json.data[x]["DM"+i.toString()].toFixed(4)+"</span>, <span style='color:blue'>"+json.data[y]["DM"+i.toString()].toFixed(4)+"</span>";
//         body.appendChild(p);
//     }
// }

function cluster_size(cluster) {
    let result = 0;
    for (let poem of json.data) {
        if (poem['cluster'] + 1 == cluster)
            result += 1;
    }
    return result;
}

function show_cluster(cluster,exact) {
    selectedCluster = cluster;

    if (exact !== undefined) {
        exact_clusters = exact;
    }
    console.log(exact_clusters);

    const body = document.getElementById("body");
    // body.style.position = "fixed";

    const selected = [...document.getElementsByClassName("selected")];
    for (let e of selected) {
        e.classList.remove("selected");
        e.style.color = "";
    }
    if (!show_poets) {
        document.getElementById("button-cluster" + cluster).classList.add("selected");
    }
    selectedPoets.fill(null);
    
    const distances = [];
    for (let i = 0; i < numPoems; i++) {
        let dist = 0;
        for (let k = 1; k <= 30; k++) { // 30
            const cluster_data = json_clusters.data.find(item => item.id === cluster);
            dist += sq(json.data[i]["DM"+k.toString()]-cluster_data["DM"+k.toString()]);
        }
        dist = Math.sqrt(dist);
        distances.push(dist);
    }
    const sorted_array = distances.toSorted();
    const min = sorted_array[0];
    const cutoff = sorted_array[Math.ceil(sorted_array.length*0.8)-1];
    let poems = [];
    for (let i = 0; i < numPoems; i++) {
        const point = document.getElementById("point"+i);
        if (json.data[i]['cluster'] == cluster) {
            poems.push(i);
            // color = [255,0,0];
            // d3.select("#point"+i).raise();
        }
        // if (!exact_clusters) {
        //     let color = colorFunction(1 - (distances[i] - min)/(cutoff - min));
        //     point.setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`);
        // }
    }
    selectedPoems = poems;

    for (let i = 0; i < numPoems; i++) {
        const point = document.getElementById("point"+i);
        let color = [204,204,204];
        point.setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`);
    }
    for (let i = 0; i < poems.length; i++) {
        const point = document.getElementById("point"+poems[i]);
        let color = [255,0,0];
        point.setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`);
        d3.select("#point"+poems[i]).raise();
    }
    
    // update HTML content
    body.replaceChildren(body.firstElementChild);
    document.getElementById("header").innerHTML = "Cluster " + cluster;
    // const labels = ["Closest: ", "Second closest: ", "Third closest: ", "Fourth closest: ", "Fifth closest: ", "Sixth closest: ", "Seventh closest: ", "Eighth closest: ", "Ninth closest: "];
    poems.sort((a,b) => distances[a] - distances[b]);
    for (let i = 0; i < 30 && i < poems.length; i++) {
        // const poem = distances.indexOf(sorted_array[i]);
        const poem = poems[i];
        const point = document.getElementById("point"+poem);
        const p = document.createElement("span");
        p.innerHTML = json.data[poem].id + "&nbsp;(" + distances[poem].toFixed(4) + ")";
        p.addEventListener("click", () => showNearestNeighbors(poem));
        p.addEventListener("mouseenter", () => {
            point.setAttribute("fill", "black");
            d3.select("#point"+poem).raise();
        });
        p.addEventListener("mouseleave", () => {
            let color;
            // if (exact_clusters) {
                if (json.data[poem]['cluster'] == cluster) color = [255,0,0];
                else color = [204,204,204];
            // } else {
            //     color = colorFunction(1 - (distances[poem] - min)/(cutoff - min));
            // }
            point.setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`)
        });
        p.classList.add("neighbor");
        body.appendChild(p);
        if (i != 29 && i != poems.length - 1) body.append(", ");
        // if (i % 3 == 2) body.appendChild(document.createElement("br"));
    }
    if (poems.length > 30) {
        body.appendChild(document.createElement("br"));
        const p = document.createElement("span");
        p.innerHTML = "+" + (poems.length - 30) + " more poems";
        body.appendChild(p);
    }

    // nearby clusters
    const cluster_header = document.createElement("h3");
    cluster_header.innerHTML = "Nearby Clusters";
    body.appendChild(cluster_header);
    const cluster_distances = [];
    for (let i = 0; i < 91; i++) {
        let dist = 0;
        for (let k = 0; k < 30; k++) {
            const cluster_data_1 = json_clusters.data.find(item => item.id === i+1);
            const cluster_data_2 = json_clusters.data.find(item => item.id === cluster);
            dist += sq(cluster_data_1["DM"+(k+1).toString()]-cluster_data_2["DM"+(k+1).toString()]);
        }
        dist = Math.sqrt(dist);
        cluster_distances.push(dist);
    }
    const sorted_clusters = cluster_distances.toSorted();
    const cluster_list = document.createElement("p");
    for (let i = 1; i <= 20; i++) {
        const span = document.createElement("span");
        span.classList.add("neighbor");
        const other_cluster = cluster_distances.indexOf(sorted_clusters[i])+1;
        span.innerHTML = other_cluster.toString() + "&nbsp;(" + sorted_clusters[i].toFixed(4) + ")";
        span.addEventListener("click", () => show_cluster(other_cluster));
        span.addEventListener("mouseenter", () => {
            for (let i = 0; i < numPoems; i++) {
                if (json.data[i]["cluster"] == other_cluster) {
                    document.getElementById("point"+i).setAttribute("fill","black");
                    d3.select("#point"+i).raise();
                }
            }
        });
        span.addEventListener("mouseleave", () => {
            for (let i = 0; i < numPoems; i++) {
                if (json.data[i]["cluster"] == other_cluster) {
                    let color;
                    // if (exact_clusters)
                        color = [204,204,204];
                    // else color = colorFunction(1 - (distances[i] - min)/(cutoff - min));
                    document.getElementById("point"+i).setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`);
                    d3.select("#point"+i).lower();
                }
            }
        });
        cluster_list.appendChild(span);
        if (i != 20) cluster_list.append(", ");
        // if (i % 5 == 0) cluster_list.appendChild(document.createElement("br"));
    }
    body.appendChild(cluster_list);

    // add buttons
    // const button1 = document.createElement("button");
    // const button2 = document.createElement("button");
    // button1.innerHTML = "Show proximity to center";
    // button2.innerHTML = "Show members of cluster";
    // button1.addEventListener("click", () => show_cluster(cluster,false));
    // button2.addEventListener("click", () => show_cluster(cluster,true));
    // if (!exact_clusters) button1.classList.add("selected");
    // else button2.classList.add("selected");
    // body.appendChild(document.createElement("br"));
    // body.appendChild(button2);
    // body.appendChild(button1);
}

function toggle() {
    show_poets = !show_poets;
    for (let elt of [...document.getElementsByClassName("button")]) {
        elt.remove();
    }
    if (!show_poets) {
        document.getElementById("toggle-button").innerHTML = "Switch to poets";
        for (let i = 1; i <= 91; i++) {
            const newDiv = document.createElement("div");
            const newButton = document.createElement("button");
            newButton.innerHTML = "Cluster " + i;
            newButton.id = "button-cluster" + i;
            newButton.classList.add("button");
            newButton.addEventListener("click",()=>{
                show_cluster(i);
            });
            if (selectedCluster == i) {
                newButton.classList.add("selected");
            }
            // list all poems in this cluster
            let poems = [];
            for (let j = 0; j < numPoems; j++) {
                if (json.data[j]['cluster'] == i) {
                    poems.push(j);
                }
            }
            newButton.addEventListener("mouseenter",()=>{
                show_preview(poems);
            });
            newButton.addEventListener("mouseleave",()=>{
                hide_preview(poems);
            });
            newDiv.appendChild(newButton);
            document.getElementById("poet-list").appendChild(newDiv);
        }
    } else {
        document.getElementById("toggle-button").innerHTML = "Switch to clusters";
        for (let i = 0; i < poets.length; i++) {
            const newDiv = document.createElement("div");
            const newButton = document.createElement("button");
            newButton.innerHTML = poets[i].toString() + ": " + poet_names[i];
            newButton.id = "button" + i;
            newButton.classList.add("button");
            newButton.addEventListener("click",()=>{
                showPoet(i);
            });
            if (selectedPoets[0] == i) {
                newButton.classList.add("selected");
            }
            // list all poems by this poet
            const poems = [];
            for (let j = 0; j < json.data.length; j++) {
                if (json.data[j].poet_1 == poets[i] || json.data[j].poet_2 == poets[i] || json.data[j].poet_3 == poets[i] || json.data[j].poet_4 == poets[i]) {
                    poems.push(j);
                }
            }
            newButton.addEventListener("mouseenter",()=>{
                show_preview(poems);
            });
            newButton.addEventListener("mouseleave",()=>{
                hide_preview(poems);
            });
            newDiv.appendChild(newButton);
            document.getElementById("poet-list").appendChild(newDiv);
        }
    }
}

function show_preview(poems) {
    for (let i = 0; i < poems.length; i++) {
        const point = document.getElementById("point"+poems[i]);
        let color = [0,0,0];
        point.setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`);
        d3.select("#point"+poems[i]).raise();
    }
}

function hide_preview(poems) {
    for (let i = 0; i < poems.length; i++) {
        const point = document.getElementById("point"+poems[i]);
        let color = [204,204,204];
        point.setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`);
    }
    for (let i = 0; i < selectedPoems.length; i++) {
        const point = document.getElementById("point"+selectedPoems[i]);
        let color = [255,0,0];
        point.setAttribute("fill", `rgb(${color[0]},${color[1]},${color[2]})`);
        d3.select("#point"+selectedPoems[i]).raise();
    }
}