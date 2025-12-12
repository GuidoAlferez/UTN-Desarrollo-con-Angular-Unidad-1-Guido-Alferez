import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  text = `Hola mi nombre es Guido Alferez. Este es un Nuevo curso de Angular, para ampliar mis conocimientos en la programacion web Full-Stack`

  saludar(){
    alert("Hola que tal! 😊")
    this.text = 'Adios👋';
  }
}
