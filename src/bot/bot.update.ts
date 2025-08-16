import { Update, Start, Help, On, Hears, Ctx, Action } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { BotService } from './bot.service';

@Update()
export class BotUpdate {
  constructor(private readonly botService: BotService) { }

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

  @Hears('📝 Profil')
  async onProfile(@Ctx() ctx: Context) {
    return this.botService.onProfile(ctx);
  }

  @Hears('📊 Statistika')
  async onStats(@Ctx() ctx: Context) {
    return this.botService.onStats(ctx);
  }

  @Hears('🎮 Oyinlar')
  async onGames(@Ctx() ctx: Context) {
    return this.botService.onGames(ctx);
  }

  @Hears('⚙️ Sozlamalar')
  async onSettings(@Ctx() ctx: Context) {
    return this.botService.onSettings(ctx);
  }

  @Hears('💬 Admin bilan boglanish')
  async onAdminContact(@Ctx() ctx: Context) {
    return this.botService.onAdminContact(ctx);
  }

  // Inline button actions
  @Action('YES')
  async onYes(@Ctx() ctx: Context) {
    return this.botService.onYes(ctx);
  }

  @Action('NO')
  async onNo(@Ctx() ctx: Context) {
    return this.botService.onNo(ctx);
  }

  @Action('MAYBE')
  async onMaybe(@Ctx() ctx: Context) {
    return this.botService.handleMaybe(ctx);
  }

  @Action('RETRY')
  async onRetry(@Ctx() ctx: Context) {
    return this.botService.handleRetry(ctx);
  }

  @Action('GAME_DICE')
  async onGameDice(@Ctx() ctx: Context) {
    return this.botService.handleGameDice(ctx);
  }

  @Action('GAME_DART')
  async onGameDart(@Ctx() ctx: Context) {
    return this.botService.handleGameDart(ctx);
  }

  @Action('GAME_FOOTBALL')
  async onGameFootball(@Ctx() ctx: Context) {
    return this.botService.handleGameFootball(ctx);
  }

  @Action('BACK_TO_MENU')
  async onBackToMenu(@Ctx() ctx: Context) {
    return this.botService.handleBackToMenu(ctx);
  }
}
//salom