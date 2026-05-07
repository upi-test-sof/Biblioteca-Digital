package com.example.demo.application;

import org.springframework.stereotype.Service;
import java.util.*;
@Service
public class mascotasService {
 private List<String> mascotas = new ArrayList<>();
 public mascotasService(){
    mascotas.add("gato");
    mascotas.add("PERRO");
 }
 public List<String> listar (){
    return mascotas;
 }
 public void agregar (String nombre) {
 mascotas.add(nombre);
 }

 public void eliminar (String nombre) {
 mascotas.remove (nombre);
 }

    
}
