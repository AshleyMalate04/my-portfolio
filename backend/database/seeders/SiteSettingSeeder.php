<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'site_name' => 'Ashley da Amena Mario Malate',
            'brand_wordmark' => 'Ashley Malate',
            'site_tagline' => [
                'pt' => 'Portfólio de desenvolvimento de software',
                'en' => 'Software development portfolio',
            ],
            'seo_title' => [
                'pt' => 'Ashley Malate | Programadora full-stack em Maputo',
                'en' => 'Ashley Malate | Full-stack developer in Maputo',
            ],
            'seo_description' => [
                'pt' => 'Ashley Malate desenha e programa sites e sistemas web em Maputo, Moçambique. Veja os projectos e fale com ela directamente.',
                'en' => 'Ashley Malate designs and builds websites and web systems in Maputo, Mozambique. See the projects and get in touch directly.',
            ],
            'primary_cta_label' => ['pt' => 'Vamos conversar', 'en' => "Let's talk"],
            // Frase da secção de contacto (editável em Definições).
            'contact_headline' => [
                'pt' => 'Tem um projecto em mente? Escreva-me.',
                'en' => 'Have a project in mind? Write to me.',
            ],
            'logo_media_id' => null,
            'favicon_media_id' => null,
            'og_image_media_id' => null,
            // Serviços, percurso e testemunhos ficam ocultos até terem conteúdo confirmado.
            'sections' => [
                'about' => true,
                'skills' => true,
                'projects' => true,
                'services' => false,
                'process' => true,
                'journey' => false,
                'testimonials' => false,
                'contact' => true,
            ],
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::query()->firstOrCreate(['key' => $key], ['value' => $value, 'is_public' => true]);
        }
    }
}
