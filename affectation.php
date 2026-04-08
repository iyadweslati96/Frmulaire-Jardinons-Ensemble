<?php
  mysql_connect("127.0.0.1", "root", "");
  mysql_select_db("BDSTI2024");

  $idMem = $_POST["idMem"];
  $mdp = $_POST["mdp"];

  $res = mysql_query("SELECT idMem FROM membre WHERE idMem = '$idMem' AND mdp = '$mdp';");
  if (mysql_num_rows($res) == 0) {
    echo "Membre inexistant !";
  } 
  else {
    $numPar = $_POST["numPar"];
    $idJar = $_POST["idJar"];

    $res2 = mysql_query("SELECT idPar FROM parcelle WHERE numPar = '$numPar' AND idJar = '$idJar';");
    $row = mysql_fetch_array($res2);
    $idPar = $row['idPar'];
    
    $res3 = mysql_query("SELECT idMem FROM affectation WHERE idMem = '$idMem' AND idPar = '$idPar';");
    if (mysql_num_rows($res3) == 1) {
      echo "Affectation existante !";
    } 
    else {
      $da = date("Y-m-d");
      $res4 = mysql_query("INSERT INTO affectation VALUES('$idMem', '$idPar', '$da');");
      if (mysql_affected_rows() == 1) { 
        echo "Affectation reussie";
      } else {
        echo mysql_error();
      }
    }
  }
  mysql_close();
?>
  