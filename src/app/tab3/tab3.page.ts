import { Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';

@Component({
  
  selector: 'app-tab3',
   templateUrl: 'tab3.page.html',
    styleUrls: ['tab3.page.scss'],
    standalone: false,
})
export class Tab3Page {

    miNombre = '';
   miCiudad = '';
   avisameOfertas = false;

  constructor(private toastCtrl: ToastController) {}

  async guardarPerfil() {
     let textoCartel = 'Perfil guardado, ' + this.miNombre;
    let colorCartel = 'success';

    if (this.miNombre === '' || this.miCiudad === '') {
      textoCartel = 'Completa tu nombre y ciudad ';
      colorCartel = 'warning';
    }

    const cartelito = await this.toastCtrl.create({
    
      message: textoCartel,
       duration: 1500,
        color: colorCartel
     
      });
     
      await cartelito.present();
  }
}