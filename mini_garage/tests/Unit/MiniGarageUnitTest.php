<?php

namespace Tests\Unit;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MiniGarageUnitTest extends TestCase
{
    use RefreshDatabase;

    public function test_route_me_requires_authentication(): void
    {
        $response = $this->getJson('/api/me');
        $response->assertStatus(401);
    }

    public function test_vehicule_store_validation_fails_without_required_fields(): void
    {
        $user = \App\Models\User::factory()->create();

        $response = $this->actingAs($user, 'sanctum')
                         ->postJson('/api/vehicules', []);

        $response->assertStatus(422)
                 ->assertJsonValidationErrors([
                     'immatriculation', 'marque', 'modele', 'couleur',
                     'annee', 'kilometrage', 'carrosserie', 'energie', 'boite',
                 ]);
    }
}
