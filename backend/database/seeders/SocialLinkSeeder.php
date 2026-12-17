<?php

namespace Database\Seeders;

use App\Enums\SocialPlatform;
use App\Models\SocialLink;
use Illuminate\Database\Seeder;

/**
 * Redes sociais públicas. Usa firstOrCreate pela plataforma: não altera links editados no backoffice.
 */
class SocialLinkSeeder extends Seeder
{
    /** @var list<array{platform: SocialPlatform, label: string, url: string}> */
    private const LINKS = [
        ['platform' => SocialPlatform::Instagram, 'label' => 'Instagram', 'url' => 'https://www.instagram.com/as_hley___m_a_l_a_t_e/'],
        ['platform' => SocialPlatform::GitHub, 'label' => 'GitHub', 'url' => 'https://github.com/AshleyMalate04'],
        ['platform' => SocialPlatform::LinkedIn, 'label' => 'LinkedIn', 'url' => 'https://www.linkedin.com/in/ashley-malate-162448376/'],
    ];

    public function run(): void
    {
        foreach (self::LINKS as $position => $link) {
            SocialLink::query()->firstOrCreate(
                ['platform' => $link['platform']],
                ['label' => $link['label'], 'url' => $link['url'], 'sort_order' => $position + 1, 'is_published' => true],
            );
        }
    }
}
