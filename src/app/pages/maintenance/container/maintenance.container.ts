import { Component, Inject, PLATFORM_ID, signal } from '@angular/core';
import { HeaderComponent } from "../partials/header.component";
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-maintenance',
  imports: [HeaderComponent],
  template: `
    <main class="bg-[#011314] min-h-screen pb-16 lg:pb-0 relative">
      <div class="image-background-container absolute left-0 top-0 w-full h-full bg-[url('../public/assets/static/under-maintenance-pattern-1.png')] opacity-5 bg-cover bg-no-repeat bg-left"></div>
      <header class="sticky py-6 z-[100] top-0 left-0">
        <maintenance-header>
          <button (click)="copyEmail()" ngProjectAs="email-chip" class="chip cursor-pointer py-2 px-4 flex w-fit justify-center items-center gap-2 rounded-[10px] font-medium text-(color:--primary) bg-(color:--secondary) text-base text-center">
            @if(!copied()){
              {{ email }}
              <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_9_308)">
              <path d="M16.25 15.75H20.75V3.75H8.75V8.25" stroke="#058E9C" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16.25 8.25H4.25V20.25H16.25V8.25Z" stroke="#058E9C" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
              <defs>
              <clipPath id="clip0_9_308">
              <rect width="24" height="24" fill="white" transform="translate(0.5)"/>
              </clipPath>
              </defs>
              </svg>
            } @else {
              Email copiado!
            }
          </button>
        </maintenance-header>
      </header>
      <section class="content pt-12 lg:pt-20 relative h-full md:max-w-[670px] mx-auto">
        <div class="painel flex justify-center items-center h-full bg-[url('../public/assets/static/under-maintenance-pattern-2.svg')] bg-cover bg-no-repeat bg-center">
          <div class="content w-full flex flex-col items-center gap-12 justify-center max-w-[360px]">
            <div class="main-content flex flex-col items-center gap-4">
              <div class="head">
                <span class="chip py-2 px-4 flex w-fit justify-center items-center gap-2 rounded-[10px] font-medium text-(color:--secondary) bg-(color:--primary)/10 border border-(color:--primary)/15 text-sm md:text-base text-center">
                  Em breve, o novo website da Nomad
                </span>
              </div>
              <div class="title flex flex-col gap-6">
                <h1 class="h-[105px] md:h-[130px] text-5xl md:text-6xl font-bold leading-[104%] -tracking-[2.5%] text-center">
                  Breaking in. Building up.
                </h1>
                <div class="description flex flex-col gap-8 justify-center items-center">
                  <p class="text-(color:--secondary) text-center text-base md:text-lg leading-[150%] tracking-[0.5%]">
                    Estamos a preparar algo poderoso para proteger o seu negócio.
                  </p>
                  <button (click)="copyEmail()" class="chip cursor-pointer py-2 lg:hidden px-4 flex w-fit justify-center items-center gap-2 rounded-[10px] font-medium text-(color:--primary) bg-(color:--secondary) text-base text-center">
                    @if(!copied()){
                      {{ email }}
                      <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clip-path="url(#clip0_9_308)">
                      <path d="M16.25 15.75H20.75V3.75H8.75V8.25" stroke="#058E9C" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M16.25 8.25H4.25V20.25H16.25V8.25Z" stroke="#058E9C" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                      </g>
                      <defs>
                      <clipPath id="clip0_9_308">
                      <rect width="24" height="24" fill="white" transform="translate(0.5)"/>
                      </clipPath>
                      </defs>
                      </svg>
                    } @else {
                      Email copiado!
                    }
                  </button>
                </div>
              </div>
            </div>
            <div class="social-medias flex flex-col gap-6 items-stretch">
              <div class="label">
                <span class="text-semibold text-sm md:text-base text-center  text-(color:--secondary)">Acompanhe-nos</span>
              </div>
              <div class="icons flex justify-between items-stretch">
                <a href="" target="_blank" class="linkedin">
                  <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M25.9672 0.27002H3.03283C1.634 0.27002 0.5 1.40402 0.5 2.80285V25.7371C0.5 27.136 1.634 28.27 3.03283 28.27H25.9671C27.366 28.27 28.5 27.136 28.5 25.7371V2.80285C28.5 1.40402 27.366 0.27002 25.9672 0.27002ZM9.16439 24.4471C9.16439 24.8542 8.8344 25.1842 8.4273 25.1842H5.28969C4.88259 25.1842 4.5526 24.8542 4.5526 24.4471V11.2943C4.5526 10.8872 4.88259 10.5572 5.28969 10.5572H8.4273C8.8344 10.5572 9.16439 10.8872 9.16439 11.2943V24.4471ZM6.85849 9.31739C5.21228 9.31739 3.87774 7.98285 3.87774 6.33664C3.87774 4.69043 5.21228 3.35588 6.85849 3.35588C8.5047 3.35588 9.83925 4.69043 9.83925 6.33664C9.83925 7.98285 8.50478 9.31739 6.85849 9.31739ZM25.5615 24.5064C25.5615 24.8807 25.258 25.1842 24.8837 25.1842H21.5169C21.1426 25.1842 20.8391 24.8807 20.8391 24.5064V18.3371C20.8391 17.4167 21.1091 14.3041 18.434 14.3041C16.359 14.3041 15.9381 16.4346 15.8536 17.3907V24.5064C15.8536 24.8807 15.5502 25.1842 15.1759 25.1842H11.9195C11.5453 25.1842 11.2418 24.8807 11.2418 24.5064V11.235C11.2418 10.8607 11.5453 10.5572 11.9195 10.5572H15.1759C15.5501 10.5572 15.8536 10.8607 15.8536 11.235V12.3824C16.623 11.2278 17.7665 10.3365 20.2011 10.3365C25.5923 10.3365 25.5615 15.3733 25.5615 18.1408V24.5064Z" fill="#EBFDFF"/>
                  </svg>
                </a>
                <a href="" target="_blank" class="instagram">
                  <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M14.5 21.27C18.366 21.27 21.5 18.136 21.5 14.27C21.5 10.404 18.366 7.27002 14.5 7.27002C10.634 7.27002 7.5 10.404 7.5 14.27C7.5 18.136 10.634 21.27 14.5 21.27ZM14.5 18.9367C17.0773 18.9367 19.1667 16.8473 19.1667 14.27C19.1667 11.6927 17.0773 9.60335 14.5 9.60335C11.9227 9.60335 9.83333 11.6927 9.83333 14.27C9.83333 16.8473 11.9227 18.9367 14.5 18.9367Z" fill="#EBFDFF"/>
                    <path d="M21.4999 6.10335C20.8556 6.10335 20.3333 6.62569 20.3333 7.27001C20.3333 7.91434 20.8556 8.43668 21.4999 8.43668C22.1443 8.43668 22.6666 7.91434 22.6666 7.27001C22.6666 6.62569 22.1443 6.10335 21.4999 6.10335Z" fill="#EBFDFF"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M2.4297 5.25876C1.66675 6.75614 1.66675 8.71633 1.66675 12.6367V15.9034C1.66675 19.8237 1.66675 21.7839 2.4297 23.2812C3.10081 24.5984 4.17167 25.6693 5.48882 26.3404C6.9862 27.1034 8.94639 27.1034 12.8667 27.1034H16.1334C20.0538 27.1034 22.014 27.1034 23.5113 26.3404C24.8285 25.6693 25.8994 24.5984 26.5704 23.2812C27.3334 21.7839 27.3334 19.8237 27.3334 15.9034V12.6367C27.3334 8.71633 27.3334 6.75614 26.5704 5.25876C25.8994 3.94162 24.8285 2.87076 23.5113 2.19964C22.014 1.43669 20.0538 1.43669 16.1334 1.43669H12.8667C8.94639 1.43669 6.9862 1.43669 5.48882 2.19964C4.17167 2.87076 3.10081 3.94162 2.4297 5.25876ZM16.1334 3.77002H12.8667C10.8681 3.77002 9.50937 3.77184 8.45918 3.85764C7.4362 3.94122 6.91306 4.09271 6.54813 4.27866C5.67004 4.72607 4.95613 5.43998 4.50871 6.31807C4.32277 6.683 4.17128 7.20614 4.0877 8.22912C4.0019 9.27932 4.00008 10.638 4.00008 12.6367V15.9034C4.00008 17.9021 4.0019 19.2607 4.0877 20.3109C4.17128 21.334 4.32277 21.8571 4.50871 22.222C4.95613 23.1001 5.67004 23.8139 6.54813 24.2614C6.91306 24.4473 7.4362 24.5989 8.45918 24.6824C9.50937 24.7682 10.8681 24.77 12.8667 24.77H16.1334C18.1321 24.77 19.4907 24.7682 20.541 24.6824C21.564 24.5989 22.0871 24.4473 22.4521 24.2614C23.3301 23.8139 24.044 23.1001 24.4914 22.222C24.6774 21.8571 24.8289 21.334 24.9125 20.3109C24.9982 19.2607 25.0001 17.9021 25.0001 15.9034V12.6367C25.0001 10.638 24.9982 9.27932 24.9125 8.22912C24.8289 7.20614 24.6774 6.683 24.4914 6.31807C24.044 5.43998 23.3301 4.72607 22.4521 4.27866C22.0871 4.09271 21.564 3.94122 20.541 3.85764C19.4907 3.77184 18.1321 3.77002 16.1334 3.77002Z" fill="#EBFDFF"/>
                  </svg>
                </a>
                <a href="" target="_blank" class="facebook">
                  <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.7062 4.6494L16.8135 4.6459C14.0082 4.6459 12.1961 6.5044 12.1961 9.38402V11.5671H9.2937V15.5178H12.1961L12.1926 23.8959H16.2535L16.257 15.5178H19.5872L19.5846 11.568H16.257V9.71565C16.257 8.8249 16.4678 8.37427 17.6272 8.37427L19.6975 8.3734L19.7062 4.6494Z" fill="#EBFDFF"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: `
  .main-content .title h1{
    background: radial-gradient(62.15% 229.36% at 51.39% 52.92%, #FFFFFF 0%, #058E9C 100%) /* warning: gradient uses a rotation that is not supported by CSS and may not behave as expected */;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  `
})
export class MaintenanceContainer {

  email: string = 'nomadking@gmail.com';
  copied = signal(false);
  constructor(@Inject(PLATFORM_ID) private platformId: any) {}

  copyEmail(): void{
    if(!isPlatformBrowser(this.platformId)) return;
    if(this.copied()) return;
    
    navigator.clipboard.writeText(this.email);
    this.copied.set(true);

    this.enableCopyAfterSeconds();
  }

  enableCopyAfterSeconds(seconds: number = 5): void{
    const timeOut = setTimeout(() => {
      this.copied.set(false);
      clearTimeout(timeOut);
    }, seconds * 1000)
  }
}
