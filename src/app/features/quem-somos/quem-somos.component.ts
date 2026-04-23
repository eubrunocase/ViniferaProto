import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quem-somos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <div class="max-w-4xl mx-auto">
        <h1 class="font-serif text-3xl md:text-4xl font-bold text-burgundy-900 mb-6 text-center">
          Quem Somos
        </h1>
        
        <div class="bg-white rounded-xl shadow-lg p-8 mb-8">
          <p class="text-gray-700 leading-relaxed mb-4">
            A <strong class="text-burgundy-700">Vinifera Imports</strong> nasceu da paixão pelo vinho e pelo desejo de 
            levar os melhores rótulos do mundo até você. Fundada em 2018, nossa empresa se dedica a 
            selecionar cuidadosamente cada vinho de nossa coleção.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            Trabalhamos com importadoras de diversos países, garantindo procedência, qualidade e 
            autenticidade em cada garrafa. Nossa equipe de sommeliers experientes está sempre à 
            disposição para orientá-lo na escolha perfeita.
          </p>
          <p class="text-gray-700 leading-relaxed">
            Seja para momentos especiais ou para o dia a dia, a Vinifera Imports oferece condições 
            especiais tanto para pessoas físicas quanto para bares, restaurantes e estabelecimentos comerciais.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div class="bg-burgundy-50 p-6 rounded-lg">
            <h3 class="font-serif text-xl font-semibold text-burgundy-900 mb-3">Nossa Missão</h3>
            <p class="text-gray-700">
              democratizar o acesso a vinhos de alta qualidade, proporcionando experiências 
              memoráveis através de produtos selecionados e atendimento excepcional.
            </p>
          </div>
          <div class="bg-burgundy-50 p-6 rounded-lg">
            <h3 class="font-serif text-xl font-semibold text-burgundy-900 mb-3">Nossos Valores</h3>
            <ul class="text-gray-700 space-y-2">
              <li>✓ Qualidade acima de tudo</li>
              <li>✓ Transparência nos negócios</li>
              <li>✓ Paixão pelo que fazemos</li>
              <li>✓ Atendimento personalizado</li>
            </ul>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-8">
          <h3 class="font-serif text-2xl font-semibold text-burgundy-900 mb-4 text-center">
            Entre em Contato
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div class="text-3xl mb-2">📍</div>
              <p class="font-medium text-burgundy-900">Endereço</p>
              <p class="text-gray-600 text-sm">Rua dos Vinhedos, 100<br>São Paulo - SP</p>
            </div>
            <div>
              <div class="text-3xl mb-2">📞</div>
              <p class="font-medium text-burgundy-900">Telefone</p>
              <p class="text-gray-600 text-sm">(11) 9999-9999</p>
            </div>
            <div>
              <div class="text-3xl mb-2">✉️</div>
              <p class="font-medium text-burgundy-900">E-mail</p>
              <p class="text-gray-600 text-sm">contato@vinifera.com.br</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class QuemSomosComponent {}