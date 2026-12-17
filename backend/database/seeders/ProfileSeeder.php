<?php

namespace Database\Seeders;

use App\Models\Profile;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

/**
 * Perfil público, lido de database/seeders/data/profile.json.
 *
 * Contactos (email, telefone, WhatsApp), fotografia e CV não ficam no repositório:
 * preenchem-se no backoffice. Se já existir um perfil, nada é alterado.
 */
class ProfileSeeder extends Seeder
{
    public function run(): void
    {
        if (Profile::query()->exists()) {
            return;
        }

        Profile::query()->create(File::json(database_path('seeders/data/profile.json')));
    }
}
