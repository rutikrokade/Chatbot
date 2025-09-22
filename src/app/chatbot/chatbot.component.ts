import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent {
  messages: { text?: string; sender: string; image?: string; video?: string }[] = [
    { text: 'Hello! How can I help you?', sender: 'bot' }
  ];

  userInput = '';
  pendingFile: { type: 'image' | 'video'; src: string } | null = null;

  suggestions = [
    { question: 'How can I place an order?', answer: 'To place an order, select the product and click "Add to Cart", then follow the checkout steps.' },
    { question: 'How can I contact support?', answer: 'You can contact support via email at support@example.com or call 123-456-7890.' },
    { question: 'What payment methods are accepted?', answer: 'We accept credit cards, debit cards, UPI, and net banking.' },
    { question: 'Can I cancel or modify my order/service?', answer: 'Yes, you can cancel or modify your order within 24 hours of placing it.' }
  ];

  // Handle file selection
  handleFile(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result as string;
      this.pendingFile = file.type.startsWith('image') 
        ? { type: 'image', src } 
        : { type: 'video', src };
    };
    reader.readAsDataURL(file);
  }

  removePendingFile() {
    this.pendingFile = null;
  }

  // Send message (text + pending file)
  sendMessage() {
    const msgText = this.userInput.trim();
    const hasFile = !!this.pendingFile;
    if (!msgText && !hasFile) return;

    if (msgText) {
      this.messages.push({ text: msgText, sender: 'user' });
      this.respondToMessage(msgText);
    }

    if (hasFile) {
      if (this.pendingFile!.type === 'image') {
        this.messages.push({ sender: 'user', image: this.pendingFile!.src });
      } else {
        this.messages.push({ sender: 'user', video: this.pendingFile!.src });
      }
      this.pendingFile = null;
    }

    this.userInput = '';
  }

  // Handle suggestion click
  clickSuggestion(s: { question: string; answer: string }) {
    this.messages.push({ text: s.question, sender: 'user' });
    this.messages.push({ text: s.answer, sender: 'bot' });
  }

  // Bot reply for typed text
  respondToMessage(msg: string) {
    const found = this.suggestions.find(s =>
      msg.toLowerCase().includes(s.question.toLowerCase())
    );
    const reply = found ? found.answer : "I'm not sure about that. Could you try asking differently?";
    setTimeout(() => this.messages.push({ text: reply, sender: 'bot' }), 400);
  }
}