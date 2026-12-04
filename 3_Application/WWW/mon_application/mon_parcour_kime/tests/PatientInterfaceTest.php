<?php

namespace App\Tests;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

class PatientInterfaceTest extends WebTestCase
{
    public function testNewPatientPageHasFrenchLabelsAndAccessibleNavigation(): void
    {
        $client = static::createClient();
        $client->request('GET', '/patient/new');

        self::assertResponseIsSuccessful();
        self::assertSelectorExists('html[lang="fr"]');
        self::assertSelectorTextContains('h1', 'Ajouter un patient');
        self::assertSelectorExists('a[href="#contenu"]');
        self::assertSelectorExists('nav[aria-label="Navigation principale"] a[aria-current="location"]');
        self::assertSelectorTextContains('label[for="patient_Prenom"]', 'Prénom');
        self::assertSelectorTextContains('label[for="patient_Telephone"]', 'Téléphone');
        self::assertSelectorTextContains('button[type="submit"], form button', 'Enregistrer le patient');
    }
}
