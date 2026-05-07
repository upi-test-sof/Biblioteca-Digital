package com.example.demo.application;

import org.springframework.stereotype.Service;

import java.security.PublicKey;
import java.util.*;
@Service

public class VideoJuegoService {
   private List <String>   VideoJuego = new ArrayList<>();
   public VideoJuegoService (){
    VideoJuego.add("mario bros");
    VideoJuego.add("mas"); 
   }  
public List<String> listar() {
    return VideoJuego;
}
public void agregar (String nombre) {
    VideoJuego.add(nombre);
}
public void eliminar (String nombre) {
    VideoJuego.remove(nombre);
}
}

