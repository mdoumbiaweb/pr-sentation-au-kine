<?php

namespace App\Form;

use App\Entity\Patient;
use App\Entity\RendezVous;
use Symfony\Bridge\Doctrine\Form\Type\EntityType;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;

class RendezVousType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('Date', null, ['label' => 'Date'])
            ->add('Heure', null, ['label' => 'Heure'])
            ->add('patient', EntityType::class, [
                'class' => Patient::class,
                'label' => 'Patient',
                'choice_label' => function (Patient $patient): string {
                    return $patient->getNom() . ' ' . $patient->getPrenom();
                },
                'placeholder' => 'Choisir un patient',
            ])
        ;
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => RendezVous::class,
        ]);
    }
}
