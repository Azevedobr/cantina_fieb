package br.itb.projeto.cantina.rest.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;

@RestController
@RequestMapping("/usuario")
@CrossOrigin(origins = "*")
public class UsuarioController {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUsuario(@PathVariable Long id) {
        try {
            // Excluir permanentemente do banco de dados
            String sql = "DELETE FROM usuario WHERE id = ?";
            int rowsAffected = jdbcTemplate.update(sql, id);
            
            if (rowsAffected > 0) {
                return ResponseEntity.ok().body("{\"message\": \"Usuário excluído com sucesso\"}");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("{\"error\": \"Erro ao excluir usuário: " + e.getMessage() + "\"}");
        }
    }
}