import { Update, Start, Help, On, Hears, Ctx, Action } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { BotService } from './bot.service';

@Update()
export class BotUpdate {
  constructor(private readonly botService: BotService) {}

  @Start()
  async onStart(@Ctx() ctx: Context) {
    return this.botService.onStart(ctx);
  }

  @Help()
  async onHelp(@Ctx() ctx: Context) {
    return this.botService.onHelp(ctx);
  }

  @Hears('🔐 OTP sinash')
  async onOtp(@Ctx() ctx: Context) {
    return this.botService.onOtp(ctx);
  }

  @On('contact')
  async onContact(@Ctx() ctx: Context) {
    return this.botService.onContact(ctx);
  }

  @Hears('⚡ Tasdiqlash tugmalari')
  async onConfirm(@Ctx() ctx: Context) {
    return this.botService.onConfirm(ctx);
  }

  @Action('YES')
  async onYes(@Ctx() ctx: Context) {
    return this.botService.onYes(ctx);
  }

  @Action('NO')
  async onNo(@Ctx() ctx: Context) {
    return this.botService.onNo(ctx);
  }
}
