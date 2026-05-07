package com.example.demo.presentation;
import java.util.*;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.application.VideoJuegoService;
@RestController
@RequestMapping ("/Videojuegos")
public class VideoJuegoController {
    private final VideoJuegoService service;
    public VideoJuegoController (VideoJuegoService service) {
        this.service = service;
    }
    @GetMapping
    public List<String> listar(){
        return service.listar();

    }
    @PostMapping
    public String agregar (@RequestParam String nombre){
        service.agregar(nombre);
        return "juego guardado"; 
        
    }
    
    @DeleteMapping
    public String eliminar (@RequestParam String nombre){
        service.eliminar(nombre);
        return "juego eliminado"; 
        
    }
}
