<?php

namespace Database\Seeders;

use App\Enums\PublicationStatus;
use App\Models\Project;
use App\Models\ProjectCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

/**
 * Projectos do portfólio, lidos de database/seeders/data/projects.json (exportados do conteúdo real).
 *
 * - Usa firstOrCreate pelo slug: voltar a executar não altera projectos editados no backoffice.
 * - As imagens (capa e galeria) não vêm no seeder: carregam-se na Biblioteca de média.
 */
class ProjectSeeder extends Seeder
{
    private const CATEGORIES = [
        'desenvolvimento-web' => ['pt' => 'Desenvolvimento Web', 'en' => 'Web development'],
        'plataformas-digitais' => ['pt' => 'Plataformas digitais', 'en' => 'Digital platforms'],
        'seguranca-da-informacao' => ['pt' => 'Segurança da informação', 'en' => 'Information security'],
        'sistemas-de-gestao' => ['pt' => 'Sistemas de gestão', 'en' => 'Management systems'],
    ];

    public function run(): void
    {
        $categoryIds = [];
        $position = 0;

        foreach (self::CATEGORIES as $slug => $name) {
            $categoryIds[$slug] = ProjectCategory::query()->firstOrCreate(
                ['slug' => $slug],
                ['name' => $name, 'sort_order' => $position++],
            )->id;
        }

        foreach ($this->projects() as $definition) {
            $technologies = $definition['technologies'] ?? [];
            $category = $definition['category'] ?? null;
            unset($definition['technologies'], $definition['category']);

            $published = ($definition['publication_status'] ?? null) === PublicationStatus::Published->value;

            $project = Project::query()->firstOrCreate(
                ['slug' => $definition['slug']],
                [
                    ...$definition,
                    'project_category_id' => $category === null ? null : $categoryIds[$category],
                    'published_at' => $published ? now() : null,
                ],
            );

            if ($project->wasRecentlyCreated && $technologies !== []) {
                $project->technologies()->sync(collect($technologies)->mapWithKeys(
                    fn (string $name, int $index) => [SkillSeeder::technology($name)->id => ['sort_order' => $index]],
                )->all());
            }
        }
    }

    /** @return list<array<string, mixed>> */
    private function projects(): array
    {
        return File::json(database_path('seeders/data/projects.json'));
    }
}
