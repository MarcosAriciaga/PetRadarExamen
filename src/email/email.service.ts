import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { envs } from '../config/envs';

@Injectable()
export class EmailService {
  private transporter = nodemailer.createTransport({
    service: envs.MAILER_SERVICE, // 'gmail'
    auth: {
      user: envs.MAILER_EMAIL,
      pass: envs.MAILER_PASSWORD,
    },
  });

  async sendMatchNotification(foundPet: any, mapUrl: string) {
    const mailOptions = {
      from: `"PetRadar Notificaciones" <${envs.MAILER_EMAIL}>`,
      to: envs.MAILER_EMAIL, 
      subject: '¡ALERTA! Posible coincidencia de mascota en PetRadar',
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9f9fb; padding: 30px; border-radius: 12px; color: #333;">
          <div style="text-align: center; margin-bottom: 25px;">
            <h1 style="color: #ff6b6b; margin: 0; font-size: 28px; letter-spacing: 1px;">🐾 PetRadar</h1>
            <p style="color: #6c757d; font-size: 16px; margin-top: 5px;">¡Tenemos buenas noticias!</p>
          </div>

          <div style="background-color: #ffffff; padding: 25px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); margin-bottom: 20px;">
            <h2 style="color: #2b2d42; font-size: 20px; margin-top: 0; border-bottom: 2px solid #f0f0f5; padding-bottom: 10px;">¡Hemos encontrado una mascota cerca de tu zona!</h2>
            
            <div style="margin-top: 20px;">
              <h3 style="color: #4ecdc4; font-size: 16px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">📋 Datos de la mascota</h3>
              <ul style="list-style-type: none; padding: 0; margin: 0;">
                <li style="padding: 8px 0; border-bottom: 1px solid #f8f9fa;"><strong>Especie:</strong> <span style="color: #555;">${foundPet.species || foundPet.title || 'No especificada'}</span></li>
                <li style="padding: 8px 0; border-bottom: 1px solid #f8f9fa;"><strong>Raza:</strong> <span style="color: #555;">${foundPet.breed || 'No identificada'}</span></li>
                <li style="padding: 8px 0; border-bottom: 1px solid #f8f9fa;"><strong>Color:</strong> <span style="color: #555;">${foundPet.color || 'No especificado'}</span></li>
                <li style="padding: 8px 0;"><strong>Descripción:</strong> <span style="color: #555;">${foundPet.description || 'Sin descripción'}</span></li>
              </ul>
            </div>

            <div style="margin-top: 25px;">
              <h3 style="color: #ff9f1c; font-size: 16px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">👤 Datos de contacto</h3>
              <ul style="list-style-type: none; padding: 0; margin: 0; background-color: #fff9f2; padding: 15px; border-radius: 8px; border-left: 4px solid #ff9f1c;">
                <li style="padding: 4px 0;"><strong>Nombre:</strong> ${foundPet.finder_name || 'No especificado'}</li>
                <li style="padding: 4px 0;"><strong>Email:</strong> <a href="mailto:${foundPet.finder_email}" style="color: #ff9f1c; text-decoration: none;">${foundPet.finder_email || 'No especificado'}</a></li>
                <li style="padding: 4px 0;"><strong>Teléfono:</strong> ${foundPet.finder_phone || 'No especificado'}</li>
              </ul>
            </div>

            <div style="margin-top: 25px;">
              <h3 style="color: #4ecdc4; font-size: 16px; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.5px;">🗺️ Ubicación</h3>
              <p style="font-size: 13px; color: #888; margin-top: 0; margin-bottom: 15px;">🔴 Mascota Perdida &nbsp;|&nbsp; 🟢 Mascota Encontrada</p>
              <img src="${mapUrl}" alt="Mapa de PetRadar" style="width: 100%; border-radius: 8px; border: 1px solid #e1e1e8; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: block;"/>
            </div>
          </div>
          
          <div style="text-align: center; color: #a0a0a0; font-size: 12px; margin-top: 20px;">
            <p>Este es un mensaje automático de PetRadar. Por favor no respondas a este correo.</p>
          </div>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      return { ok: true, message: '¡Correo enviado con éxito!' };
    } catch (error) {
      console.error('Error enviando el correo:', error);
      return { ok: false, message: 'Error enviando el correo', error };
    }
  }

  async sendTestEmail(to: string) {
    const mailOptions = {
      from: `"PetRadar Test" <${envs.MAILER_EMAIL}>`,
      to: to || envs.MAILER_EMAIL,
      subject: 'PetRadar - Correo de Prueba',
      text: '¡Hola! Este es un correo de prueba de PetRadar para verificar la configuración de Nodemailer.',
      html: '<h1>PetRadar</h1><p>¡Hola! Este es un correo de prueba para verificar que la configuración de correo funciona correctamente.</p>',
    };

    try {
      await this.transporter.sendMail(mailOptions);
      return { ok: true, message: 'Correo de prueba enviado con éxito' };
    } catch (error) {
      return { ok: false, message: 'Error enviando correo de prueba', error };
    }
  }

  async checkConnection() {
    try {
      await this.transporter.verify();
      return {
        ok: true,
        message: 'Conexión con el servidor de correo establecida correctamente',
        service: envs.MAILER_SERVICE,
        user: envs.MAILER_EMAIL
      };
    } catch (error) {
      return {
        ok: false,
        message: 'No se pudo conectar con el servidor de correo',
        error
      };
    }
  }
}
