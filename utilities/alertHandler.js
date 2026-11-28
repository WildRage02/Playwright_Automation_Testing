
export class AlertHandler {
  // Accept a browser alert or confirmation dialog
  static async acceptDialog(page) {
    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
  }

  // Dismiss a browser confirmation dialog
  static async dismissDialog(page) {
    page.once('dialog', async (dialog) => {
      await dialog.dismiss();
    });
  }

  // Read the message displayed in a browser dialog
  static async getDialogMessage(page) {
    return new Promise((resolve) => {
      page.once('dialog', async (dialog) => {
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
  }

  // Accept a prompt and enter a value
  static async acceptPrompt(page, value) {
    page.once('dialog', async (dialog) => {
      await dialog.accept(value);
    });
  }
}