package com.example.demo.application;

import org.springframework.stereotype.Service;
import com.example.demo.domain.peliculas;
import java.util.*;

import javax.print.DocFlavor.STRING;

@Service

public class peliculasService {
 private List<String> pelicula = new ArrayList<>();
  public peliculasService (){
    pelicula.add("el señor de los anillos"); 
    pelicula.add("avastar 2 ");
  }
  public List<String> listar() {
    return pelicula;
  }
    public void agregar(String nombre){
    pelicula.add(nombre);

  }
  public void eliminar (String nombre){
    pelicula.remove(nombre);
    
  }
}
