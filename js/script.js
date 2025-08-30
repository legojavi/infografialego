$(document).ready(function(){

$("#salon").attr("visibility", "hidden");
$("#1975").attr("visibility", "hidden");
$("#1978").attr("visibility", "hidden");
$("#1989").attr("visibility", "hidden");
$("#1999").attr("visibility", "hidden");
$("#actualidad").attr("visibility", "hidden");
$("#personalizar").attr("visibility", "hidden");


const $lego1 = $("#lego1");
    $lego1.addClass("pulse-loop");

    $lego1.hover(
        function() {
            $(this).removeClass("pulse-loop").addClass("bounce-loop");
        },
        function() {
            $(this).removeClass("bounce-loop");
        }
    );
 
 $lego1.click(function(){
        $(this).removeClass("pulse-loop bounce-loop");
    });

 $("#lego1").click(function() {
  $("#inicio").attr("visibility", "hidden");
  $("#salon").attr("visibility", "visible");

  $("#texto1").attr("visibility", "hidden");
  $("#flenegra1-op").attr("visibility", "hidden");
  $("#texto2").attr("visibility", "hidden");
  $("#flenegra2-op").attr("visibility", "hidden");
  $("#texto3").attr("visibility", "hidden");
  $("#flenegra3-op").attr("visibility", "hidden");
        });

const $lego2 = $("#lego2");
    $lego2.addClass("bounce-loop");
$lego2.hover(
        function() {
            $(this).removeClass("bounce-loop");
        }
    );

$lego2.click(function(){
        $("#texto1").attr("visibility", "visible");
        $("#flenegra1-op").attr("visibility", "visible");
    });


$("#flenegra1-op").click(function(){
    $("#texto1").hide();
    $("#flenegra1-op").hide();
    $("#texto2").attr("visibility", "visible");
    $("#flenegra2-op").attr("visibility", "visible");
    });

$("#flenegra2-op").click(function(){
    $("#texto2").hide();
    $("#flenegra2-op").hide();
    $("#texto3").attr("visibility", "visible");
    $("#flenegra3-op").attr("visibility", "visible");
    });

$("#flenegra3-op").click(function(){
    $("#texto3").hide();
    $("#flenegra3-op").hide();
    });

$("#cuadro").hover(
  function() {
    $(this).addClass("rotate-loop");
    $("[id*='cuadro']").addClass("active");
  },
  function() {
    $(this).removeClass("rotate-loop");
  }
);

$("#cuadro").click(function(){
    $("#salon").hide();
    $("#1975").attr("visibility", "visible");
    $("#texto4").attr("visibility", "hidden");
    $("#flenegra4-op").attr("visibility", "hidden");
    $("#texto5").attr("visibility", "hidden");
    $("#flenegra5-op").attr("visibility", "hidden");
    $("#texto6").attr("visibility", "hidden");
    $("#flenegra6-op").attr("visibility", "hidden");
    $("#texto7").attr("visibility", "hidden");
    $("#flenegra7-op").attr("visibility", "hidden");
    $("#texto8").attr("visibility", "hidden");
    $("#flenegra8-op").attr("visibility", "hidden");
});



const $lego3 = $("#lego3");
    $lego3.addClass("bounce-loop");
$lego3.click(
        function() {
            $(this).removeClass("bounce-loop");
        }
    );

$lego3.click(function(){
        $("#texto4").attr("visibility", "visible");
        $("#flenegra4-op").attr("visibility", "visible");
    });

$("#flenegra4-op").click(function(){
    $("#texto4").hide();
    $("#flenegra4-op").hide();
    $("#texto5").attr("visibility", "visible");
    $("#flenegra5-op").attr("visibility", "visible");
    });

$("#flenegra5-op").click(function(){
    $("#texto5").hide();
    $("#flenegra5-op").hide();
    $("#texto6").attr("visibility", "visible");
    $("#flenegra6-op").attr("visibility", "visible");
    });

$("#flenegra6-op").click(function(){
    $("#texto6").hide();
    $("#flenegra6-op").hide();
    $("#texto7").attr("visibility", "visible");
    $("#flenegra7-op").attr("visibility", "visible");
    });

$("#flenegra7-op").click(function(){
    $("#texto7").hide();
    $("#flenegra7-op").hide();
    $("#texto8").attr("visibility", "visible");
    $("#flenegra8-op").attr("visibility", "visible");
    });

$("#flenegra8-op").click(function(){
    $("#1975").hide();

/* PAGINA 1978*/

    $("#1978").attr("visibility", "visible");
    $("#texto9").attr("visibility", "hidden");
    $("#flenegra9-op").attr("visibility", "hidden");
    $("#texto10").attr("visibility", "hidden");
    $("#flenegra10-op").attr("visibility", "hidden");
    $("#texto11").attr("visibility", "hidden");
    $("#flenegra11-op").attr("visibility", "hidden");
    $("#texto12").attr("visibility", "hidden");
    $("#flenegra12-op").attr("visibility", "hidden");
    });



const $ano1978 = $("#ano1978");
    $ano1978.addClass("pulse-loop");

    $("#piernasastro1978").attr("visibility", "hidden");
	$("#torsoastro1978").attr("visibility", "hidden");
	$("#cabezaastro1978").attr("visibility", "hidden");
	$("#cascoastro1978").attr("visibility", "hidden");
	$("#caballero").attr("visibility", "hidden");
	$("#policia").attr("visibility", "hidden");


    $("#ano1978").click(function(){
    	 $ano1978.removeClass("pulse-loop");
        const finalX = 0; 
        const finalY = 0; 

        $("#caballero").attr("visibility", "visible"); 
        $({x: 1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#caballero").attr("transform", `translate(${now}, 0)`);
            }
        });


        $("#policia").attr("visibility", "visible"); 
        $({x: -1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#policia").attr("transform", `translate(${now}, 0)`);
            }
        });

        $("#piernasastro1978").attr("visibility", "visible"); 
        $({y: -1400}).animate({y: finalY}, {
            duration: 1000,
            step: function(now){
                $("#piernasastro1978").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#torsoastro1978").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 1500,
            step: function(now){
                $("#torsoastro1978").attr("transform", `translate(0, ${now})`);
            }
        });


       $("#cabezaastro1978").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2000,
            step: function(now){
                $("#cabezaastro1978").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#cascoastro1978").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2500,
            step: function(now){
                $("#cascoastro1978").attr("transform", `translate(0, ${now})`);
            }
        });
    });

  
    $("#astro-final").click(function(){
    	$("#texto9").attr("visibility", "visible");
    	$("#flenegra9-op").attr("visibility", "visible");
    });

    $("#flenegra9-op").click(function(){
    $("#texto9").hide();
    $("#flenegra9-op").hide();
    $("#texto10").attr("visibility", "visible");
    $("#flenegra10-op").attr("visibility", "visible");
    });

    $("#flenegra10-op").click(function(){
    $("#texto10").hide();
    $("#flenegra10-op").hide();
    $("#texto11").attr("visibility", "visible");
    $("#flenegra11-op").attr("visibility", "visible");
    });

    $("#flenegra11-op").click(function(){
    $("#texto11").hide();
    $("#flenegra11-op").hide();
    $("#texto12").attr("visibility", "visible");
    $("#flenegra12-op").attr("visibility", "visible");
    });

    $("#flenegra12-op").click(function(){
    $("#texto12").hide();
    $("#flenegra12-op").hide();

     /* PAGINA 1989*/

    $("#1989").attr("visibility", "visible");
    $("#texto13").attr("visibility", "hidden");
    $("#flenegra13-op").attr("visibility", "hidden");
    $("#texto14").attr("visibility", "hidden");
    $("#flenegra14-op").attr("visibility", "hidden");
    });





const $ano1989 = $("#ano1989");
    $ano1989.addClass("pulse-loop");

    $("#piernaspiratamujer1989").attr("visibility", "hidden");
	$("#torsopiratamujer1989").attr("visibility", "hidden");
	$("#cabezapiratamujer1989").attr("visibility", "hidden");
	$("#panuelo1989").attr("visibility", "hidden");
	$("#pirata").attr("visibility", "hidden");
	$("#vaquero").attr("visibility", "hidden");


    $("#ano1989").click(function(){
    	 $ano1989.removeClass("pulse-loop");
        const finalX = 0; 
        const finalY = 0; 

        $("#pirata").attr("visibility", "visible"); 
        $({x: 1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#pirata").attr("transform", `translate(${now}, 0)`);
            }
        });


        $("#vaquero").attr("visibility", "visible"); 
        $({x: -1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#vaquero").attr("transform", `translate(${now}, 0)`);
            }
        });

        $("#piernaspiratamujer1989").attr("visibility", "visible"); 
        $({y: -1400}).animate({y: finalY}, {
            duration: 1000,
            step: function(now){
                $("#piernaspiratamujer1989").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#torsopiratamujer1989").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 1500,
            step: function(now){
                $("#torsopiratamujer1989").attr("transform", `translate(0, ${now})`);
            }
        });


       $("#cabezapiratamujer1989").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2000,
            step: function(now){
                $("#cabezapiratamujer1989").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#panuelo1989").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2500,
            step: function(now){
                $("#panuelo1989").attr("transform", `translate(0, ${now})`);
            }
        });
    });

  
    $("#pirata-final").click(function(){
    	$("#texto13").attr("visibility", "visible");
    	$("#flenegra13-op").attr("visibility", "visible");
    });

    $("#flenegra13-op").click(function(){
    $("#texto13").hide();
    $("#flenegra13-op").hide();
    $("#texto14").attr("visibility", "visible");
    $("#flenegra14-op").attr("visibility", "visible");
    });

    $("#flenegra14-op").click(function(){
    $("#1989").hide();

     /* PAGINA 1999*/

    $("#1999").attr("visibility", "visible");
    $("#texto15").attr("visibility", "hidden");
    $("#flenegra15-op").attr("visibility", "hidden");
    $("#texto16").attr("visibility", "hidden");
    $("#flenegra16-op").attr("visibility", "hidden");
    });





const $ano1999 = $("#ano1999");
    $ano1999.addClass("pulse-loop");

    $("#piernasdv1999").attr("visibility", "hidden");
	$("#torsodv1999").attr("visibility", "hidden");
	$("#capadv1999").attr("visibility", "hidden");
	$("#cabezadv1999").attr("visibility", "hidden");
	$("#cascodv1999").attr("visibility", "hidden");
	$("#yoda").attr("visibility", "hidden");
	$("#leia").attr("visibility", "hidden");


    $("#ano1999").click(function(){
    	 $ano1999.removeClass("pulse-loop");
        const finalX = 0; 
        const finalY = 0; 

        $("#yoda").attr("visibility", "visible"); 
        $({x: 1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#yoda").attr("transform", `translate(${now}, 0)`);
            }
        });


        $("#leia").attr("visibility", "visible"); 
        $({x: -1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#leia").attr("transform", `translate(${now}, 0)`);
            }
        });

        $("#piernasdv1999").attr("visibility", "visible"); 
        $({y: -1400}).animate({y: finalY}, {
            duration: 1000,
            step: function(now){
                $("#piernasdv1999").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#torsodv1999").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 1500,
            step: function(now){
                $("#torsodv1999").attr("transform", `translate(0, ${now})`);
            }
        });


       $("#capadv1999").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2000,
            step: function(now){
                $("#capadv1999").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#cabezadv1999").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2500,
            step: function(now){
                $("#cabezadv1999").attr("transform", `translate(0, ${now})`);
            }
        });

        $("#cascodv1999").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 3000,
            step: function(now){
                $("#cascodv1999").attr("transform", `translate(0, ${now})`);
            }
        });
    });

  
    $("#dv-final").click(function(){
    	$("#texto15").attr("visibility", "visible");
    	$("#flenegra15-op").attr("visibility", "visible");
    });

    $("#flenegra15-op").click(function(){
    $("#texto15").hide();
    $("#flenegra15-op").hide();
    $("#texto16").attr("visibility", "visible");
    $("#flenegra16-op").attr("visibility", "visible");
    });

    $("#flenegra16-op").click(function(){
    $("#1999").hide();
    
 /* PAGINA actualidad*/

    $("#actualidad").attr("visibility", "visible");
    $("#texto17").attr("visibility", "hidden");
    $("#flenegra17-op").attr("visibility", "hidden");
    $("#texto18").attr("visibility", "hidden");
    $("#flenegra18-op").attr("visibility", "hidden");
    $("#texto19").attr("visibility", "hidden");
    $("#flenegra19-op").attr("visibility", "hidden");
    });




const $ano2025 = $("#ano2025");
    $ano2025.addClass("pulse-loop");

    $("#piernasbatmanact").attr("visibility", "hidden");
	$("#torsobatmanact").attr("visibility", "hidden");
	$("#capabatmanact").attr("visibility", "hidden");
	$("#cabezabatmanact").attr("visibility", "hidden");
	$("#cascobatmanact").attr("visibility", "hidden");
	$("#bruja").attr("visibility", "hidden");
	$("#potter").attr("visibility", "hidden");


    $("#ano2025").click(function(){
    	 $ano2025.removeClass("pulse-loop");
        const finalX = 0; 
        const finalY = 0; 

        $("#bruja").attr("visibility", "visible"); 
        $({x: 1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#bruja").attr("transform", `translate(${now}, 0)`);
            }
        });


        $("#potter").attr("visibility", "visible"); 
        $({x: -1400}).animate({x: finalX}, {
            duration: 1000,
            step: function(now){
                $("#potter").attr("transform", `translate(${now}, 0)`);
            }
        });

        $("#piernasbatmanact").attr("visibility", "visible"); 
        $({y: -1400}).animate({y: finalY}, {
            duration: 1000,
            step: function(now){
                $("#piernasbatmanact").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#torsobatmanact").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 1500,
            step: function(now){
                $("#torsobatmanact").attr("transform", `translate(0, ${now})`);
            }
        });


       $("#capabatmanact").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2000,
            step: function(now){
                $("#capabatmanact").attr("transform", `translate(0, ${now})`);
            }
        });


        $("#cabezabatmanact").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 2500,
            step: function(now){
                $("#cabezabatmanact").attr("transform", `translate(0, ${now})`);
            }
        });

        $("#cascobatmanact").attr("visibility", "visible");
        $({y: -1400}).animate({y: finalY}, {
            duration: 3000,
            step: function(now){
                $("#cascobatmanact").attr("transform", `translate(0, ${now})`);
            }
        });
    });

  
    $("#batman-final").click(function(){
    	$("#texto17").attr("visibility", "visible");
    	$("#flenegra17-op").attr("visibility", "visible");
    });

    $("#flenegra17-op").click(function(){
    $("#texto17").hide();
    $("#flenegra17-op").hide();
    $("#texto18").attr("visibility", "visible");
    $("#flenegra18-op").attr("visibility", "visible");
    });

    $("#flenegra18-op").click(function(){
    $("#texto18").hide();
    $("#flenegra18-op").hide();
    $("#texto19").attr("visibility", "visible");
    $("#flenegra19-op").attr("visibility", "visible");
    });

    $("#flenegra19-op").click(function(){
    $("#actualidad").hide();
    $("#personalizar").attr("visibility", "visible");
    });






const objetosPelo = [
  "cascobatman",
  "cascodv",
  "pelolargonegro",
  "pelocortoazul",
  "melenacortanegra",
  "melenacortarubia",
  "pelolargorojo",
  "pelorepeinado",
  "gorropoli",
  "cascocaballero",
  "cascoastro",
  "peloharry",
  "sombreroindy",
  "gorropirata",
  "panuelopirata",
  "peloleia",
  "pelojoker"
];

let indicePelo = 0;

function mostrarPelo(i) {
  objetosPelo.forEach(id => document.getElementById(id).classList.remove("activo"));
  document.getElementById(objetosPelo[i]).classList.add("activo");
}

mostrarPelo(indicePelo);

document.getElementById("flepeloder").addEventListener("click", () => {
  indicePelo = (indicePelo + 1) % objetosPelo.length;
  mostrarPelo(indicePelo);
});

document.getElementById("flepeloizq").addEventListener("click", () => {
  indicePelo = (indicePelo - 1 + objetosPelo.length) % objetosPelo.length;
  mostrarPelo(indicePelo);
});



const objetosCabeza = [
  "cabezabatman",
  "cabezajoker",
  "cabezaindy",
  "cabezabruja",
  "cabezavaquero",
  "cabezamujerparche",
  "cabezapiratahombre",
  "cabezayoda",
  "cabezadv",
  "cabezamujer1",
  "cabezasonrisa1",
  "cabezalando",
  "cabezamujer2",
  "cabezahombre2",
  "cabezahombre3",
  "cabezamujer3",
  "cabezaharry",
  "cabezasonrisa2",
  "cabezadormida",
  "cabezahombre4",
  "cabezaseria",
  "cabezahombre5"
];

let indiceCabeza = 0;

function mostrarCabeza(i) {
  objetosCabeza.forEach(id => document.getElementById(id).classList.remove("activo"));
  document.getElementById(objetosCabeza[i]).classList.add("activo");
}

mostrarCabeza(indiceCabeza);

document.getElementById("flecabezader").addEventListener("click", () => {
  indiceCabeza = (indiceCabeza + 1) % objetosCabeza.length;
  mostrarCabeza(indiceCabeza);
});

document.getElementById("flecabezaizq").addEventListener("click", () => {
  indiceCabeza = (indiceCabeza - 1 + objetosCabeza.length) % objetosCabeza.length;
  mostrarCabeza(indiceCabeza);
});



const objetosTorso = [
  "torsobatman",
  "torsoamarillo",
  "torsoverde",
  "torsoazulosc",
  "torsoazul",
  "torsoblanco",
  "torsorojo",
  "torsonegro",
  "torsojoker",
  "torsoyoda",
  "torsovaquero",
  "torsopiratamujer",
  "torsodv",
  "torsoleia",
  "torsopiratahombre",
  "torsopoli",
  "torsocaballero",
  "torsoastro",
  "torsoharry",
  "torsobruja",
];

let indiceTorso = 0;

function mostrarTorso(i) {
  objetosTorso.forEach(id => document.getElementById(id).classList.remove("activo"));
  document.getElementById(objetosTorso[i]).classList.add("activo");
}

mostrarTorso(indiceTorso);

document.getElementById("fletorsoder").addEventListener("click", () => {
  indiceTorso = (indiceTorso + 1) % objetosTorso.length;
  mostrarTorso(indiceTorso);
});

document.getElementById("fletorsoizq").addEventListener("click", () => {
  indiceTorso = (indiceTorso - 1 + objetosTorso.length) % objetosTorso.length;
  mostrarTorso(indiceTorso);
});



const objetosPiernas = [
  "piernasbatman",
  "piernasamarillas",
  "piernasblancas",
  "piernasazules",
  "piernasrojas",
  "piernasnegras",
  "piernasazulesosc",
  "piernasverdes",
  "piernaspirata",
  "falda"
];

let indicePiernas = 0;

function mostrarPiernas(i) {
  objetosPiernas.forEach(id => document.getElementById(id).classList.remove("activo"));
  document.getElementById(objetosPiernas[i]).classList.add("activo");
}

mostrarPiernas(indicePiernas);

document.getElementById("flepiernasder").addEventListener("click", () => {
  indicePiernas = (indicePiernas + 1) % objetosPiernas.length;
  mostrarPiernas(indicePiernas);
});

document.getElementById("flepiernasizq").addEventListener("click", () => {
  indicePiernas = (indicePiernas - 1 + objetosPiernas.length) % objetosPiernas.length;
  mostrarPiernas(indicePiernas);
});






function reset1978() {
    // Reset visibilidades
    $("#1978").attr("visibility", "visible");
    $("#texto9, #texto10, #texto11, #texto12").attr("visibility", "hidden");
    $("#flenegra9-op, #flenegra10-op, #flenegra11-op, #flenegra12-op").attr("visibility", "hidden");

    $("#piernasastro1978, #torsoastro1978, #cabezaastro1978, #cascoastro1978, #caballero, #policia").attr("visibility", "hidden");

    // Reset transformaciones
    $("#caballero").attr("transform", "translate(1400,0)");
    $("#policia").attr("transform", "translate(-1400,0)");
    $("#piernasastro1978, #torsoastro1978, #cabezaastro1978, #cascoastro1978").attr("transform", "translate(0,-1400)");

    // Reset animaciones CSS
    $("#ano1978").removeClass("pulse-loop");
    void $("#ano1978")[0].offsetWidth; // fuerza reflow
    $("#ano1978").addClass("pulse-loop");
}

// Usarlo al cambiar de página
$("#fle1975der").click(function(){
    $("#1975").hide();
    reset1978();
    $("#1978").show();
});


/************************************
 * RESET COMPLETO DE TODAS LAS PÁGINAS
 ************************************/

// ---------- 1975 ----------
function reset1975() {
    $("#1975").attr("visibility", "visible");
    $("#texto4, #texto5, #texto6, #texto7, #texto8").attr("visibility", "hidden");
    $("#flenegra4-op, #flenegra5-op, #flenegra6-op, #flenegra7-op, #flenegra8-op").attr("visibility", "hidden");

    const $lego3 = $("#lego3");
    $lego3.removeClass("bounce-loop");
    void $lego3[0].offsetWidth;
    $lego3.addClass("bounce-loop");

    $lego3.off("click").on("click", function(){
        $lego3.removeClass("bounce-loop");
        $("#texto4").attr("visibility", "visible");
        $("#flenegra4-op").attr("visibility", "visible");
    });

    $("#flenegra4-op").off("click").on("click", function(){
        $("#texto4").hide();
        $("#flenegra4-op").hide();
        $("#texto5").attr("visibility", "visible");
        $("#flenegra5-op").attr("visibility", "visible");
    });

    $("#flenegra5-op").off("click").on("click", function(){
        $("#texto5").hide();
        $("#flenegra5-op").hide();
        $("#texto6").attr("visibility", "visible");
        $("#flenegra6-op").attr("visibility", "visible");
    });

    $("#flenegra6-op").off("click").on("click", function(){
        $("#texto6").hide();
        $("#flenegra6-op").hide();
        $("#texto7").attr("visibility", "visible");
        $("#flenegra7-op").attr("visibility", "visible");
    });

    $("#flenegra7-op").off("click").on("click", function(){
        $("#texto7").hide();
        $("#flenegra7-op").hide();
        $("#texto8").attr("visibility", "visible");
        $("#flenegra8-op").attr("visibility", "visible");
    });

    $("#flenegra8-op").off("click").on("click", function(){
        $("#texto8").hide();
        $("#flenegra8-op").hide();
        $("#1975").hide();
        reset1978();
        $("#1978").show();
    });
}

// ---------- 1978 ----------
function reset1978() {
    $("#1978").attr("visibility", "visible");
    $("#texto9, #texto10, #texto11, #texto12").attr("visibility", "hidden");
    $("#flenegra9-op, #flenegra10-op, #flenegra11-op, #flenegra12-op").attr("visibility", "hidden");
    $("#piernasastro1978, #torsoastro1978, #cabezaastro1978, #cascoastro1978, #caballero, #policia").attr("visibility", "hidden");

    $("#caballero").attr("transform", "translate(1400,0)");
    $("#policia").attr("transform", "translate(-1400,0)");
    $("#piernasastro1978, #torsoastro1978, #cabezaastro1978, #cascoastro1978").attr("transform", "translate(0,-1400)");

    const $ano1978 = $("#ano1978");
    $ano1978.removeClass("pulse-loop");
    void $ano1978[0].offsetWidth;
    $ano1978.addClass("pulse-loop");

    $ano1978.off("click").on("click", function(){
        $ano1978.removeClass("pulse-loop");
        const finalX=0, finalY=0;

        $("#caballero").attr("visibility","visible");
        $({x:1400}).animate({x:finalX},{duration:1000,step:function(now){$("#caballero").attr("transform",`translate(${now},0)`);}});
        $("#policia").attr("visibility","visible");
        $({x:-1400}).animate({x:finalX},{duration:1000,step:function(now){$("#policia").attr("transform",`translate(${now},0)`);}});
        $("#piernasastro1978").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1000,step:function(now){$("#piernasastro1978").attr("transform",`translate(0,${now})`);}});
        $("#torsoastro1978").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1500,step:function(now){$("#torsoastro1978").attr("transform",`translate(0,${now})`);}});
        $("#cabezaastro1978").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2000,step:function(now){$("#cabezaastro1978").attr("transform",`translate(0,${now})`);}});
        $("#cascoastro1978").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2500,step:function(now){$("#cascoastro1978").attr("transform",`translate(0,${now})`);}});
    });

    $("#astro-final").off("click").on("click", function(){
        $("#texto9").attr("visibility","visible");
        $("#flenegra9-op").attr("visibility","visible");
    });

    $("#flenegra9-op").off("click").on("click", function(){
        $("#texto9").hide();
        $("#flenegra9-op").hide();
        $("#texto10").attr("visibility","visible");
        $("#flenegra10-op").attr("visibility","visible");
    });

    $("#flenegra10-op").off("click").on("click", function(){
        $("#texto10").hide();
        $("#flenegra10-op").hide();
        $("#texto11").attr("visibility","visible");
        $("#flenegra11-op").attr("visibility","visible");
    });

    $("#flenegra11-op").off("click").on("click", function(){
        $("#texto11").hide();
        $("#flenegra11-op").hide();
        $("#texto12").attr("visibility","visible");
        $("#flenegra12-op").attr("visibility","visible");
    });

    $("#flenegra12-op").off("click").on("click", function(){
        $("#texto12").hide();
        $("#flenegra12-op").hide();
        $("#1978").hide();
        reset1989();
        $("#1989").show();
    });
}

// ---------- 1989 ----------
function reset1989() {
    $("#1989").attr("visibility","visible");
    $("#texto13,#texto14").attr("visibility","hidden");
    $("#flenegra13-op,#flenegra14-op").attr("visibility","hidden");
    $("#piernaspiratamujer1989,#torsopiratamujer1989,#cabezapiratamujer1989,#panuelo1989,#pirata,#vaquero").attr("visibility","hidden");

    const $ano1989 = $("#ano1989");
    $ano1989.removeClass("pulse-loop");
    void $ano1989[0].offsetWidth;
    $ano1989.addClass("pulse-loop");

    $ano1989.off("click").on("click", function(){
        $ano1989.removeClass("pulse-loop");
        const finalX=0, finalY=0;

        $("#pirata").attr("visibility","visible");
        $({x:1400}).animate({x:finalX},{duration:1000,step:function(now){$("#pirata").attr("transform",`translate(${now},0)`);}});
        $("#vaquero").attr("visibility","visible");
        $({x:-1400}).animate({x:finalX},{duration:1000,step:function(now){$("#vaquero").attr("transform",`translate(${now},0)`);}});
        $("#piernaspiratamujer1989").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1000,step:function(now){$("#piernaspiratamujer1989").attr("transform",`translate(0,${now})`);}});
        $("#torsopiratamujer1989").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1500,step:function(now){$("#torsopiratamujer1989").attr("transform",`translate(0,${now})`);}});
        $("#cabezapiratamujer1989").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2000,step:function(now){$("#cabezapiratamujer1989").attr("transform",`translate(0,${now})`);}});
        $("#panuelo1989").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2500,step:function(now){$("#panuelo1989").attr("transform",`translate(0,${now})`);}});
    });

    $("#pirata-final").off("click").on("click", function(){
        $("#texto13").attr("visibility","visible");
        $("#flenegra13-op").attr("visibility","visible");
    });

    $("#flenegra13-op").off("click").on("click", function(){
        $("#texto13").hide();
        $("#flenegra13-op").hide();
        $("#texto14").attr("visibility","visible");
        $("#flenegra14-op").attr("visibility","visible");
    });

    $("#flenegra14-op").off("click").on("click", function(){
        $("#texto14").hide();
        $("#flenegra14-op").hide();
        $("#1989").hide();
        reset1999();
        $("#1999").show();
    });
}

// ---------- 1999 ----------
function reset1999() {
    $("#1999").attr("visibility","visible");
    $("#texto15,#texto16").attr("visibility","hidden");
    $("#flenegra15-op,#flenegra16-op").attr("visibility","hidden");
    $("#piernasdv1999,#torsodv1999,#capadv1999,#cabezadv1999,#cascodv1999,#yoda,#leia").attr("visibility","hidden");

    const $ano1999 = $("#ano1999");
    $ano1999.removeClass("pulse-loop");
    void $ano1999[0].offsetWidth;
    $ano1999.addClass("pulse-loop");

    $ano1999.off("click").on("click", function(){
        $ano1999.removeClass("pulse-loop");
        const finalX=0, finalY=0;

        $("#yoda").attr("visibility","visible");
        $({x:1400}).animate({x:finalX},{duration:1000,step:function(now){$("#yoda").attr("transform",`translate(${now},0)`);}});
        $("#leia").attr("visibility","visible");
        $({x:-1400}).animate({x:finalX},{duration:1000,step:function(now){$("#leia").attr("transform",`translate(${now},0)`);}});
        $("#piernasdv1999").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1000,step:function(now){$("#piernasdv1999").attr("transform",`translate(0,${now})`);}});
        $("#torsodv1999").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1500,step:function(now){$("#torsodv1999").attr("transform",`translate(0,${now})`);}});
        $("#capadv1999").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2000,step:function(now){$("#capadv1999").attr("transform",`translate(0,${now})`);}});
        $("#cabezadv1999").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2500,step:function(now){$("#cabezadv1999").attr("transform",`translate(0,${now})`);}});
        $("#cascodv1999").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:3000,step:function(now){$("#cascodv1999").attr("transform",`translate(0,${now})`);}});
    });

    $("#dv-final").off("click").on("click", function(){
        $("#texto15").attr("visibility","visible");
        $("#flenegra15-op").attr("visibility","visible");
    });

    $("#flenegra15-op").off("click").on("click", function(){
        $("#texto15").hide();
        $("#flenegra15-op").hide();
        $("#texto16").attr("visibility","visible");
        $("#flenegra16-op").attr("visibility","visible");
    });

    $("#flenegra16-op").off("click").on("click", function(){
        $("#texto16").hide();
        $("#flenegra16-op").hide();
        $("#1999").hide();
        resetActualidad();
        $("#actualidad").show();
    });
}

// ---------- ACTUALIDAD ----------
function resetActualidad() {
    $("#actualidad").attr("visibility","visible");
    $("#texto17,#texto18,#texto19").attr("visibility","hidden");
    $("#flenegra17-op,#flenegra18-op,#flenegra19-op").attr("visibility","hidden");
    $("#piernasbatmanact,#torsobatmanact,#capabatmanact,#cabezabatmanact,#cascobatmanact,#bruja,#potter").attr("visibility","hidden");

    const $ano2025 = $("#ano2025");
    $ano2025.removeClass("pulse-loop");
    void $ano2025[0].offsetWidth;
    $ano2025.addClass("pulse-loop");

    $ano2025.off("click").on("click", function(){
        $ano2025.removeClass("pulse-loop");
        const finalX=0, finalY=0;

        $("#bruja").attr("visibility","visible");
        $({x:1400}).animate({x:finalX},{duration:1000,step:function(now){$("#bruja").attr("transform",`translate(${now},0)`);}});
        $("#potter").attr("visibility","visible");
        $({x:-1400}).animate({x:finalX},{duration:1000,step:function(now){$("#potter").attr("transform",`translate(${now},0)`);}});
        $("#piernasbatmanact").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1000,step:function(now){$("#piernasbatmanact").attr("transform",`translate(0,${now})`);}});
        $("#torsobatmanact").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:1500,step:function(now){$("#torsobatmanact").attr("transform",`translate(0,${now})`);}});
        $("#capabatmanact").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2000,step:function(now){$("#capabatmanact").attr("transform",`translate(0,${now})`);}});
        $("#cabezabatmanact").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:2500,step:function(now){$("#cabezabatmanact").attr("transform",`translate(0,${now})`);}});
        $("#cascobatmanact").attr("visibility","visible");
        $({y:-1400}).animate({y:finalY},{duration:3000,step:function(now){$("#cascobatmanact").attr("transform",`translate(0,${now})`);}});
    });

    $("#batman-final").off("click").on("click", function(){
        $("#texto17").attr("visibility","visible");
        $("#flenegra17-op").attr("visibility","visible");
    });

    $("#flenegra17-op").off("click").on("click", function(){
        $("#texto17").hide();
        $("#flenegra17-op").hide();
        $("#texto18").attr("visibility","visible");
        $("#flenegra18-op").attr("visibility","visible");
    });

    $("#flenegra18-op").off("click").on("click", function(){
        $("#texto18").hide();
        $("#flenegra18-op").hide();
        $("#texto19").attr("visibility","visible");
        $("#flenegra19-op").attr("visibility","visible");
    });

    $("#flenegra19-op").off("click").on("click", function(){
        $("#texto19").hide();
        $("#flenegra19-op").hide();
        $("#actualidad").hide();
        $("#personalizar").attr("visibility","visible");
    });
}


function resetPersonalizar() {
  
  indicePelo = 0;
  indiceCabeza = 0;
  indiceTorso = 0;
  indicePiernas = 0;

  
  mostrarPelo(indicePelo);
  mostrarCabeza(indiceCabeza);
  mostrarTorso(indiceTorso);
  mostrarPiernas(indicePiernas);

  
  document.getElementById("personalizar").style.visibility = "visible";
}


// ---------- FLECHAS ------------
$("#fle1975der").click(function(){ $("#1975").hide(); reset1978(); $("#1978").show(); });
$("#fle1978izq").click(function(){ $("#1978").hide(); reset1975(); $("#1975").show(); });
$("#fle1978der").click(function(){ $("#1978").hide(); reset1989(); $("#1989").show(); });

$("#fle1989izq").click(function(){ $("#1989").hide(); reset1978(); $("#1978").show(); });
$("#fle1989der").click(function(){ $("#1989").hide(); reset1999(); $("#1999").show(); });

$("#fle1999izq").click(function(){ $("#1999").hide(); reset1989(); $("#1989").show(); });
$("#fle1999der").click(function(){ $("#1999").hide(); resetActualidad(); $("#actualidad").show(); });

$("#actizq").click(function(){ $("#actualidad").hide(); reset1999(); $("#1999").show(); });
$("#actder").click(function(){ $("#actualidad").hide(); resetPersonalizar(); $("#personalizar").show(); });

$("#perizq").click(function(){ $("#personalizar").hide(); resetActualidad(); $("#actualidad").show(); });



document.getElementById("perder").addEventListener("click", function() {
    location.reload();
  });
















});