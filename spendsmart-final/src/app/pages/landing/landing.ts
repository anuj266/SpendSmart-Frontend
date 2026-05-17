import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.html',
  styleUrls: ['./landing.css']
})
export class LandingComponent {

  constructor(private router: Router) {}

  goToLogin(): void {
    this.router.navigate(['/auth'], { queryParams: { tab: 'login' } });
  }

  goToSignup(): void {
    this.router.navigate(['/auth'], { queryParams: { tab: 'register' } });
  }

  // Features shown in the features section
  features = [
    {
      icon: '📊',
      title: 'Smart Analytics',
      desc: 'Visual breakdowns of your spending by category, month, and year. Understand where every rupee goes.'
    },
    {
      icon: '🎯',
      title: 'Budget Tracking',
      desc: 'Set monthly budgets per category. Get alerts before you overspend — not after.'
    },
    {
      icon: '🔄',
      title: 'Recurring Transactions',
      desc: 'Track subscriptions and recurring bills automatically. Never be surprised by a charge again.'
    },
    {
      icon: '💰',
      title: 'Income Management',
      desc: 'Log multiple income sources. See your net savings and income vs expense at a glance.'
    },
    {
      icon: '🔔',
      title: 'Smart Notifications',
      desc: 'Instant alerts for budget limits, upcoming payments, and monthly summaries.'
    },
    {
      icon: '📁',
      title: 'Category Management',
      desc: 'Create custom categories for expenses and income. Organize your finances your way.'
    }
  ];

  // Stats shown in hero section
  stats = [
    { value: '10K+', label: 'Transactions Tracked' },
    { value: '₹0', label: 'Cost to Start' },
    { value: '100%', label: 'Private & Secure' }
  ];

  // Steps for "How it works"
  steps = [
    { num: '01', title: 'Create Your Account', desc: 'Sign up free in under 30 seconds. No credit card required.' },
    { num: '02', title: 'Add Your Transactions', desc: 'Log expenses and income. Set up recurring payments once.' },
    { num: '03', title: 'Set Your Budgets', desc: 'Define monthly spending limits per category.' },
    { num: '04', title: 'Track & Grow', desc: 'Watch your analytics, get alerts, and save more every month.' }
  ];

  // FAQ
  faqs = [
    { q: 'Is SpendSmart free to use?', a: 'Yes, completely free. Create an account and start tracking immediately.', open: false },
    { q: 'Is my financial data secure?', a: 'All data is stored locally on your own machine. We never share your data with third parties.', open: false },
    { q: 'Can I track multiple income sources?', a: 'Yes. Add as many income sources as you need — salary, freelance, investments, and more.', open: false },
    { q: 'Does it support recurring transactions?', a: 'Yes. Set up recurring expenses or income once and they are tracked automatically.', open: false },
    { q: 'Can I export my data?', a: 'CSV export is coming soon. You will be able to download all your transactions any time.', open: false }
  ];

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
