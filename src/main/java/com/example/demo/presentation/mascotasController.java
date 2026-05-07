package com.example.demo.presentation;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.application.mascotasService;
import com.example.demo.domain.mascotas;

import jakarta.websocket.server.PathParam;

@RestController
@RequestMapping("/mascotas")
public class mascotasController {
    private mascotasService service;
    public mascotasController (mascotasService service){
    this.service = service;
    }
    @GetMapping
    public List<String> listar (){
        return service.listar();
    }

    @PostMapping
    public String agregar(@RequestParam String nombre){
        service.agregar(nombre);
        return ("mascota agregada");

    }
    @DeleteMapping
    public String eliminar(@RequestParam String nombre){
        service.eliminar(nombre);
        return ("mascota agregada");

    }
}
