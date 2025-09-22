import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app/app.component';
import { ChatbotComponent } from './app/chatbot/chatbot.component';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(FormsModule),
    ChatbotComponent
  ]
}).catch(err => console.error(err));
