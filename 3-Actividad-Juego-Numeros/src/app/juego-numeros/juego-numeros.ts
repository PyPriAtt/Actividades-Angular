import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-juego-numeros',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './juego-numeros.html',
  styleUrls: ['./juego-numeros.css']
})
export class JuegoNumerosComponent {

  numeroActual: number = 0;
  haGanado: boolean = false;
  mensaje: string = 'Presiona el botón para jugar';
  intentos: number = 0;

  private generarNumeroAleatorio(): number {
    return Math.floor(Math.random() * 10) + 1;
  }
  jugar(): void {
    this.intentos++;
    this.numeroActual = this.generarNumeroAleatorio();

    if (this.numeroActual === 7) {
      this.mensaje = '🎉 ¡GANASTE! 🎉';
      this.haGanado = true;
    } else if (this.numeroActual >= 8) {
      this.mensaje = '📈 ¡Muy alto! Sigue intentando';
    } else {
      this.mensaje = '📉 ¡Muy bajo! Sigue intentando';
    }
  }

  reiniciar(): void {
    this.numeroActual = 0;
    this.haGanado = false;
    this.intentos = 0;
    this.mensaje = 'Presiona el botón para jugar';
  }
}
