<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

/**
 * Conteúdo inicial com os dados conhecidos do perfil.
 *
 * - Não cria utilizadores nem credenciais: use "php artisan admin:create".
 * - Usa firstOrCreate: voltar a executar não substitui alterações feitas no backoffice.
 * - Projectos publicados vêm de seeders/data/projects.json; serviços ficam em rascunho.
 * - Imagens, contactos e CV não são semeados: carregam-se no backoffice.
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            SiteSettingSeeder::class,
            ProfileSeeder::class,
            SocialLinkSeeder::class,
            SkillSeeder::class,
            JourneySeeder::class,
            ServiceSeeder::class,
            ProcessStepSeeder::class,
            ProjectSeeder::class,
        ]);
    }
}
