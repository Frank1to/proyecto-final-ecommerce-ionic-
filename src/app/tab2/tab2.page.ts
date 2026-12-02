import { ChangeDetectorRef,Component }  from '@angular/core';
import { AlertController } from '@ionic/angular/lazy';
import { CarritoService } from '../services/carrito.service';
 
@Component({
selector: 'app-tab2',
templateUrl: 'tab2.page.html',
styleUrls: ['tab2.page.scss'],
standalone: false,

  })
  export class Tab2Page {

    constructor(
      public canasto: CarritoService,
      private alertCtrl: AlertController,
      private cdr: ChangeDetectorRef   
     ){}

     //SE EJECUTA CADA VEZ QUE SE ENTRA EN LA PESTAÑA
     ionViewWillEnter(){
      this.cdr.markForCheck();
     }

     async preguntarSiVacia(){
      const pregunta = await this.alertCtrl.create({
        header:'Vaciar carrito',
        message: '¿Seguro que queres sacar todos los productos?',
        buttons:[
          {text: 'Cancelar', role: 'cancel'},
          {
            text: 'Vaciar',
            handler:() => {
              this.canasto.vaciarCanasto();
              this.cdr.markForCheck();
            }
          }
        ]
      });
     
       await pregunta.present();
      } 
     }
    