package com.example.demo.presentation;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.*;
import com.example.demo.application.peliculasService;

@RestController
@RequestMapping ("/peliculas")
public class peliculasController {
 private final peliculasService service;
 public peliculasController (peliculasService service){
    this.service = service;
 }
 @GetMapping
 public List<String> listar() {
    return service.listar(); 
 }

 @PostMapping
 public String agregar(@RequestParam String nombre){
  service.agregar(nombre);
  return "pelicula agregada ";
 } 
 @DeleteMapping 
public String eliminar(@RequestParam String nombre){
  service.eliminar(nombre);
  return "pelicula eliminada ";
 } 
}
