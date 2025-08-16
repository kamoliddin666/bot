import { Injectable } from '@nestjs/common';
import { Context } from 'telegraf';

@Injectable()
export class BotService {
  async onStart(ctx: Context) {
    await ctx.reply(
      'Assalomu alaykum! 😊 \n\nQuyidagilardan birini tanlang:',
      {
        reply_markup: {
          keyboard: [
            [{ text: '📞 Telefon raqam yuborish', request_contact: true }],
            [{ text: '🔐 OTP sinash' }],
            [{ text: '⚡ Tasdiqlash tugmalari' }],
          ],
          resize_keyboard: true,
          one_time_keyboard: true,
        },
      },
    );
  }

  async onHelp(ctx: Context) {
    await ctx.reply('ℹ️ Yordam uchun admin bilan bog‘laning.');
  }

  async onOtp(ctx: Context) {
    await ctx.reply('📱 Iltimos, telefon raqamingizni yuboring');
  }

  async onContact(ctx: Context) {
    const contact = (ctx.message as any).contact;
    await ctx.reply(`✅ Raqam qabul qilindi: ${contact.phone_number}`);
    await ctx.reply('Sizga OTP yuborildi: 1234');
  }

  async onConfirm(ctx: Context) {
    await ctx.reply('👇 Birini tanlang:', {
      reply_markup: {
        inline_keyboard: [
          [{ text: '✅ Ha', callback_data: 'YES' }],
          [{ text: '❌ Yo‘q', callback_data: 'NO' }],
        ],
      },
    });
  }

  async onYes(ctx: Context) {
    await ctx.reply('Siz ✅ Ha ni tanladingiz');
  }

  async onNo(ctx: Context) {
    await ctx.reply('Siz ❌ Yo‘q ni tanladingiz');
  }
}
