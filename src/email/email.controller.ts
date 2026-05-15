import { Controller, Post, Get, Body } from '@nestjs/common';
import { EmailService } from './email.service';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send-match')
  sendMatch(@Body() body: any) {
    const { foundPet, mapUrl } = body;
    return this.emailService.sendMatchNotification(foundPet, mapUrl);
  }

  @Post('test')
  sendTest(@Body() body: any) {
    const { to } = body;
    return this.emailService.sendTestEmail(to);
  }

  @Get('status')
  getStatus() {
    return this.emailService.checkConnection();
  }
}
