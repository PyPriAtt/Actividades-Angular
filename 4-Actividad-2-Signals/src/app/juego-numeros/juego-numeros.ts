import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-juego-numeros',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './juego-numeros.html',
  styleUrls: ['./juego-numeros.css']
})
export class JuegoNumeros {
  // Signals
  numeroActual = signal(0);
  mensaje = signal('🎲 Presiona el botón para empezar');
  intentos = signal(0);
  haGanado = signal(false);

  // Computed: se actualiza automáticamente según los signals dependientes
  estadoJuego = computed(() => {
    if (this.haGanado()) return '🎉 ¡GANASTE!';
    if (this.intentos() === 0) return '🎮 ¡Listo para jugar!';
    return `🎯 Intento ${this.intentos()}`;
  });

  // Método para generar número aleatorio
  generarNumero() {
    const nuevoNumero = Math.floor(Math.random() * 10) + 1;

    this.numeroActual.set(nuevoNumero);
    this.intentos.update(i => i + 1);

    if (nuevoNumero === 7) {
      this.mensaje.set('🎉 ¡INCREÍBLE! ¡Obtuviste el 7! 🎉');
      this.haGanado.set(true);
    } else if (nuevoNumero > 7) {
      this.mensaje.set('📈 ¡Muy alto! El 7 es menor');
    } else {
      this.mensaje.set('📉 ¡Muy bajo! El 7 es mayor');
    }
  }

  // Método para reiniciar el juego
  reiniciarJuego() {
    this.numeroActual.set(0);
    this.mensaje.set('🎲 Presiona el botón para empezar');
    this.intentos.set(0);
    this.haGanado.set(false);
  }
}
