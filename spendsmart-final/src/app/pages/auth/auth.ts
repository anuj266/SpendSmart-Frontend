import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthApiService } from '../../core/services/auth-api.service';
import { SessionService } from '../../core/services/session.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css']
})
export class AuthComponent implements OnInit {
  activeTab: 'login' | 'register' = 'login';
  loading = false;
  errorMessage = '';

  loginForm = { email: '', password: '' };
  registerForm = { firstName: '', lastName: '', email: '', password: '' };

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly authApi = inject(AuthApiService);
  private readonly session = inject(SessionService);

  ngOnInit(): void {
    if (this.session.isLoggedIn()) {
      this.router.navigate(['/app/dashboard']);
      return;
    }
    this.route.queryParams.subscribe(params => {
      this.activeTab = params['tab'] === 'register' ? 'register' : 'login';
    });
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  switchTab(tab: 'login' | 'register'): void {
    this.activeTab = tab;
    this.errorMessage = '';
  }

  doLogin(): void {
    this.loading = true;
    this.errorMessage = '';
    this.authApi.login(this.loginForm).subscribe({
      next: response => {
        this.authApi.getProfile(response.userId).subscribe({
          next: profile => {
            this.session.setProfile(profile);
            this.router.navigate(['/app/dashboard']);
          },
          error: () => this.router.navigate(['/app/dashboard'])
        });
      },
      error: err => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Invalid email or password.';
      }
    });
  }

  doRegister(): void {
    this.loading = true;
    this.errorMessage = '';
    const payload = {
      fullName: `${this.registerForm.firstName} ${this.registerForm.lastName}`.trim(),
      email: this.registerForm.email,
      password: this.registerForm.password
    };
    this.authApi.register(payload).subscribe({
      next: response => {
        this.authApi.getProfile(response.userId).subscribe({
          next: profile => {
            this.session.setProfile(profile);
            this.router.navigate(['/app/dashboard']);
          },
          error: () => this.router.navigate(['/app/dashboard'])
        });
      },
      error: err => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Registration failed. Please try again.';
      }
    });
  }

  loginWithGoogle(): void {
    this.authApi.googleConfig().subscribe({
      next: config => {
        const redirectUri = `${window.location.origin}/auth/google/callback`;

        // Generate PKCE code verifier + challenge
        const codeVerifier = this.generateCodeVerifier();

        // Generate state for CSRF protection
        const state = this.generateCodeVerifier(); // same random method, different value

        // Store BOTH under consistent keys that google-callback.ts will read
        sessionStorage.setItem('oauth_code_verifier', codeVerifier);
        sessionStorage.setItem('oauth_state', state);

        this.generateCodeChallenge(codeVerifier).then(codeChallenge => {
          const params = new URLSearchParams({
            client_id: config.clientId,
            redirect_uri: redirectUri,
            response_type: 'code',
            scope: 'openid email profile',
            state,
            code_challenge: codeChallenge,
            code_challenge_method: 'S256'
          });
          window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
        });
      },
      error: () => {
        this.errorMessage = 'Google login unavailable. Please use email/password.';
      }
    });
  }

  private generateCodeVerifier(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }

  private async generateCodeChallenge(verifier: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode(...new Uint8Array(digest)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }
}
