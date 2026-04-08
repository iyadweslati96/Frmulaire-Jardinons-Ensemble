function alphaSpace(ch)
{
for(i=0;i<ch.length;i++)
    if((ch.charAt(i).toUpperCase()!=' ')&&((ch.charAt(i).toUpperCase()<"A")
        ||(ch.charAt(i).toUpperCase()>"Z")))
        return false ;
return true;
}

 
  function inscription()
   {
    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var da = document.getElementById("da").value;
    var mdp = document.getElementById("mdp").value;
    var rmdp = document.getElementById("rmdp").value;
  
    var f = document.getElementById("f").checked;
    var m = document.getElementById("m").checked;
  
    var ann = Number(da.substr(0, 4));
  
    if (
      nom==""||
      nom.length > 50 ||
      !alphaSpace(nom)||
      nom.indexOf(" ") == -1
     ) 
     {
            alert("Veuillez verifier votre nom");
            return false;
         }

     if (
            email.length > 50 ||
            email.charAt(0).toUpperCase()<"A" ||
            email.charAt(0).toUpperCase()>"Z"||
            email.substr(email.length - 3, 3) != ".tn"
        ) 
        {
            alert("Veuillez verifier votre email");
            return false;
      }

      if (ann < 1950 || ann > 2006) 
        {
           alert("Veuillez verifier votre date de naissance");
            return false;
        } 
      
      if (!f && !m) 
        {
            alert("Veuillez selectionner votre genre");
            return false;
        } 

      if (mdp.length != 6 || mdp.indexOf(" ") > -1) 
        {
          alert("Veuillez verifier votre mot de passe");
          return false;
        }
    
      if (rmdp != mdp) 
        {
           alert("Veuillez entrer le meme mot de passe");
           return false;
        }   

   }


   function choixParcelle(x) {
    document.getElementById("numPar").value = x;
  }
  
  function affectation() {
    var idMem = document.getElementById("idMem").value;
    var mdp = document.getElementById("mdp").value;
    var idJar = document.getElementById("idJar").selectedIndex;
    var numPar = document.getElementById("numPar").value;
  
    if (idMem < 1) 
      {
        alert("Veuillez verifier votre identifiant");
        return false;
      }
  
    if (mdp.length != 6 || mdp.indexOf(" ") > -1) 
      {
        alert("Veuillez verifier votre mot de passe");
        return false;
      } 
    if (idJar < 1) 
      {
        alert("Veuillez selectionner un jardin");
        return false;
      } 
    if (numPar < 1) 
      {
        alert("Veuillez verifier le numero de parcelle");
        return false;
     } 
     
     
  }