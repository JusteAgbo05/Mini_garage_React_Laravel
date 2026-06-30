<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;
use App\Models\Vehicule;
use App\Models\Reparation;
use App\Models\Technicien;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    // -------------------------------------------------------
    // AUTH
    // -------------------------------------------------------

    public function test_login_avec_identifiants_valides(): void
    {
        $user = User::factory()->create(['password' => bcrypt('password123')]);

        $response = $this->postJson('/api/login', [
            'email'    => $user->email,
            'password' => 'password123',
        ]);

        $response->assertStatus(200)->assertJsonStructure(['access_token', 'user']);
    }

    public function test_login_avec_identifiants_invalides(): void
    {
        User::factory()->create(['password' => bcrypt('correct')]);

        $response = $this->postJson('/api/login', [
            'email'    => 'inexistant@test.com',
            'password' => 'mauvais',
        ]);

        $response->assertStatus(422);
    }

    public function test_logout_avec_token_valide(): void
    {
        $user  = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer $token")
             ->postJson('/api/logout')
             ->assertStatus(200);
    }

    public function test_me_retourne_utilisateur_authentifie(): void
    {
        $user  = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer $token")
             ->getJson('/api/me')
             ->assertStatus(200)
             ->assertJsonFragment(['email' => $user->email]);
    }

    // -------------------------------------------------------
    // VEHICULES
    // -------------------------------------------------------

    public function test_index_vehicules_retourne_liste(): void
    {
        Vehicule::factory()->count(3)->create();

        $this->getJson('/api/vehicules')->assertStatus(200)->assertJsonCount(3);
    }

    public function test_store_vehicule_valide(): void
    {
        $data = [
            'immatriculation' => 'AB-123-CD',
            'marque'          => 'Peugeot',
            'modele'          => '208',
            'couleur'         => 'Rouge',
            'annee'           => 2020,
            'kilometrage'     => 45000,
            'carrosserie'     => 'Berline',
            'energie'         => 'Essence',
            'boite'           => 'Manuelle',
        ];

        $this->postJson('/api/vehicules', $data)
             ->assertStatus(201)
             ->assertJsonFragment(['immatriculation' => 'AB-123-CD']);
    }

    public function test_show_vehicule_existant(): void
    {
        $vehicule = Vehicule::factory()->create();

        $this->getJson("/api/vehicules/{$vehicule->id}")
             ->assertStatus(200)
             ->assertJsonFragment(['id' => $vehicule->id]);
    }

    public function test_update_vehicule(): void
    {
        $vehicule = Vehicule::factory()->create();

        $data = [
            'immatriculation' => $vehicule->immatriculation,
            'marque'          => 'Renault',
            'modele'          => $vehicule->modele,
            'couleur'         => $vehicule->couleur,
            'annee'           => $vehicule->annee,
            'kilometrage'     => $vehicule->kilometrage,
            'carrosserie'     => $vehicule->carrosserie,
            'energie'         => $vehicule->energie,
            'boite'           => $vehicule->boite,
        ];

        $this->putJson("/api/vehicules/{$vehicule->id}", $data)
             ->assertStatus(200)
             ->assertJsonFragment(['marque' => 'Renault']);
    }

    public function test_delete_vehicule(): void
    {
        $vehicule = Vehicule::factory()->create();

        $this->deleteJson("/api/vehicules/{$vehicule->id}")->assertStatus(200);
        $this->assertDatabaseMissing('vehicules', ['id' => $vehicule->id]);
    }

    // -------------------------------------------------------
    // REPARATIONS
    // -------------------------------------------------------

    public function test_index_reparations_retourne_liste(): void
    {
        $vehicule = Vehicule::factory()->create();
        Reparation::factory()->count(3)->create(['vehicule_id' => $vehicule->id]);

        $this->getJson('/api/reparations')->assertStatus(200)->assertJsonCount(3);
    }

    public function test_store_reparation_valide(): void
    {
        $vehicule    = Vehicule::factory()->create();
        $techniciens = Technicien::factory()->count(2)->create();

        $data = [
            'vehicule_id'       => $vehicule->id,
            'date'              => '2025-01-15',
            'duree_main_oeuvre' => 3,
            'objet_reparation'  => 'Remplacement plaquettes de frein',
            'techniciens'       => $techniciens->pluck('id')->toArray(),
        ];

        $this->postJson('/api/reparations', $data)
             ->assertStatus(201)
             ->assertJsonFragment(['objet_reparation' => 'Remplacement plaquettes de frein']);
    }

    public function test_show_reparation_existante(): void
    {
        $reparation = Reparation::factory()->create();

        $this->getJson("/api/reparations/{$reparation->id}")
             ->assertStatus(200)
             ->assertJsonFragment(['id' => $reparation->id]);
    }

    public function test_update_reparation(): void
    {
        $vehicule    = Vehicule::factory()->create();
        $techniciens = Technicien::factory()->count(1)->create();
        $reparation  = Reparation::factory()->create(['vehicule_id' => $vehicule->id]);

        $data = [
            'vehicule_id'       => $vehicule->id,
            'date'              => '2025-02-20',
            'duree_main_oeuvre' => 2,
            'objet_reparation'  => 'Vidange moteur',
            'techniciens'       => $techniciens->pluck('id')->toArray(),
        ];

        $this->putJson("/api/reparations/{$reparation->id}", $data)
             ->assertStatus(200)
             ->assertJsonFragment(['objet_reparation' => 'Vidange moteur']);
    }

    public function test_delete_reparation(): void
    {
        $reparation = Reparation::factory()->create();

        $this->deleteJson("/api/reparations/{$reparation->id}")->assertStatus(200);
        $this->assertDatabaseMissing('reparations', ['id' => $reparation->id]);
    }

    // -------------------------------------------------------
    // TECHNICIENS
    // -------------------------------------------------------

    public function test_index_techniciens_retourne_liste(): void
    {
        Technicien::factory()->count(3)->create();

        $this->getJson('/api/techniciens')->assertStatus(200)->assertJsonCount(3);
    }

    public function test_store_technicien_valide(): void
    {
        $data = [
            'nom'        => 'Dupont',
            'prenom'     => 'Jean',
            'specialite' => 'Electronique',
        ];

        $this->postJson('/api/techniciens', $data)
             ->assertStatus(201)
             ->assertJsonFragment(['nom' => 'Dupont']);
    }

    public function test_show_technicien_existant(): void
    {
        $technicien = Technicien::factory()->create();

        $this->getJson("/api/techniciens/{$technicien->id}")
             ->assertStatus(200)
             ->assertJsonFragment(['id' => $technicien->id]);
    }

    public function test_update_technicien(): void
    {
        $technicien = Technicien::factory()->create();

        $data = [
            'nom'        => $technicien->nom,
            'prenom'     => $technicien->prenom,
            'specialite' => 'Carrosserie',
        ];

        $this->putJson("/api/techniciens/{$technicien->id}", $data)
             ->assertStatus(200)
             ->assertJsonFragment(['specialite' => 'Carrosserie']);
    }

    public function test_delete_technicien(): void
    {
        $technicien = Technicien::factory()->create();

        $this->deleteJson("/api/techniciens/{$technicien->id}")->assertStatus(200);
        $this->assertDatabaseMissing('techniciens', ['id' => $technicien->id]);
    }
}
