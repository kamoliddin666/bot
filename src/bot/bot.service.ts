import { Injectable } from '@nestjs/common';
import { Context } from 'telegraf';

@Injectable()
export class BotService {
  async onStart(ctx: Context) {
    await ctx.reply('🎉 Assalomu alaykum! Bot ishga tushdi!', {
      reply_markup: {
        keyboard: [
          [{ text: '📞 Telefon raqam yuborish', request_contact: true }],
          [{ text: '🔐 OTP sinash' }, { text: '📊 Statistika' }],
          [{ text: '⚡ Tasdiqlash tugmalari' }, { text: '🎮 Oyinlar' }],
          [{ text: '📝 Profil' }, { text: '⚙️ Sozlamalar' }],
          [{ text: '💬 Admin bilan boglanish' }],
        ],
        resize_keyboard: true,
      },
    });
  }

  async onHelp(ctx: Context) {
    await ctx.reply('ℹ️ Yordam: /start - Boshlash, /help - Yordam');
  }

  async onOtp(ctx: Context) {
    await ctx.reply('📱 Telefon raqamingizni yuboring!');
  }

  async onContact(ctx: Context) {
    const contact = (ctx.message as any).contact;
    await ctx.reply(`✅ Raqam qabul qilindi: ${contact.phone_number}`);
  }

  async onConfirm(ctx: Context) {
    await ctx.reply('�� Tanlang:', {
      reply_markup: {
        inline_keyboard: [
          [{ text: '✅ Ha', callback_data: 'YES' }, { text: '❌ Yoq', callback_data: 'NO' }],
          [{ text: '🤔 Bilmayman', callback_data: 'MAYBE' }, { text: '🔄 Qayta', callback_data: 'RETRY' }]
        ],
      },
    });
  }

  async onProfile(ctx: Context) {
    await ctx.reply(`👤 Profil: ${ctx.from?.first_name}\n🆔 ID: ${ctx.from?.id}`);
  }

  async onStats(ctx: Context) {
    await ctx.reply('📊 Bot statistikasi: 1 foydalanuvchi');
  }

  async onGames(ctx: Context) {
    await ctx.reply('🎮 Oyinlar:', {
      reply_markup: {
        inline_keyboard: [
          [{ text: '🎲 Zar', callback_data: 'GAME_DICE' }, { text: '🎯 Nishon', callback_data: 'GAME_DART' }],
          [{ text: '⚽ Futbol', callback_data: 'GAME_FOOTBALL' }]
        ]
      }
    });
  }

  async onSettings(ctx: Context) {
    await ctx.reply('⚙️ Sozlamalar menusi');
  }

  async onAdminContact(ctx: Context) {
    await ctx.reply('💬 Admin: @admin_username');
  }

  async onYes(ctx: Context) {
    await ctx.editMessageText('✅ Ha tanladingiz!');
  }

  async onNo(ctx: Context) {
    await ctx.editMessageText('❌ Yoq tanladingiz!');
  }

  async handleMaybe(ctx: Context) {
    await ctx.editMessageText('🤔 Bilmayman tanladingiz!');
  }

  async handleRetry(ctx: Context) {
    await ctx.editMessageText('🔄 Qayta urinish...');
    await this.onConfirm(ctx);
  }

  async handleGameDice(ctx: Context) {
    await ctx.reply('🎲 Zar tashlanmoqda...');
    await ctx.replyWithDice();
  }

  async handleGameDart(ctx: Context) {
    await ctx.reply('🎯 Nishon...');
    await ctx.replyWithDice({ emoji: '🎯' });
  }

  async handleGameFootball(ctx: Context) {
    await ctx.reply('⚽ Futbol...');
    await ctx.replyWithDice({ emoji: '⚽' });
  }

  async handleBackToMenu(ctx: Context) {
    await ctx.editMessageText('🏠 Asosiy menyu');
    await this.onStart(ctx);
  }
}
