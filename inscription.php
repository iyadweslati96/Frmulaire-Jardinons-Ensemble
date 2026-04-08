<?php

  mysql_connect("127.0.0.1", "root", "");
  mysql_select_db("BDSTI2024");

  $email = $_POST["email"];
  $res = mysql_query("SELECT email FROM membre WHERE email = '$email';");

  if (mysql_num_rows($res) == 1) 
    {
      echo "Adresse email deja utilisee !";
    } 
  else 
  {
    $nom = $_POST["nom"];
    $da = $_POST["da"];
    $genre = $_POST["genre"];
    $mdp = $_POST["mdp"];

    $res2 = mysql_query("INSERT INTO membre VALUES('', '$nom', '$genre', '$da', '$email', '$mdp');");

    if ($res2) // On peut ecrire : if (mysql_affected_rows() == 1) 
    { 
      $res3 = mysql_query("SELECT idMem FROM membre WHERE email = '$email'; ");
      $l = mysql_fetch_array($res3);
      echo $l["idMem"] . " Inscription reussie";
    } 
    else 
    {
      echo mysql_error();
    }
  }
  mysql_close();
?>