<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleAndPermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            // Dashboard
            'view_dashboard',

            // Caminhões
            'view_caminhoes', 'create_caminhoes', 'edit_caminhoes', 'delete_caminhoes',

            // Motoristas
            'view_motoristas', 'create_motoristas', 'edit_motoristas', 'delete_motoristas',

            // Postos
            'view_postos', 'create_postos', 'edit_postos', 'delete_postos',

            // Viagens
            'view_viagens', 'create_viagens', 'edit_viagens', 'delete_viagens',

            // Abastecimentos
            'view_abastecimentos', 'create_abastecimentos', 'edit_abastecimentos', 'delete_abastecimentos',

            // Alertas
            'view_alertas', 'resolve_alertas', 'delete_alertas',

            // Relatórios
            'view_relatorios', 'export_relatorios',

            // Auditoria
            'view_auditoria',

            // Mapa
            'view_mapa',

            // Usuários
            'view_users', 'create_users', 'edit_users', 'delete_users',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
        }

        $roles = [
            'Admin Provincial' => $permissions,
            'Gestor' => [
                'view_dashboard', 'view_caminhoes', 'view_motoristas', 'view_postos',
                'view_viagens', 'view_abastecimentos', 'view_alertas', 'resolve_alertas',
                'view_relatorios', 'export_relatorios', 'view_mapa', 'view_auditoria',
            ],
            'Supervisor' => [
                'view_dashboard', 'view_caminhoes', 'view_motoristas', 'view_postos',
                'view_viagens', 'view_abastecimentos', 'view_alertas', 'resolve_alertas',
                'view_relatorios', 'view_mapa',
            ],
            'Fiscal' => [
                'view_dashboard', 'view_caminhoes', 'view_motoristas', 'view_postos',
                'view_viagens', 'view_abastecimentos', 'view_alertas', 'view_mapa',
            ],
            'Operador' => [
                'view_dashboard', 'view_viagens', 'create_viagens', 'view_abastecimentos',
                'create_abastecimentos', 'view_postos',
            ],
        ];

        foreach ($roles as $roleName => $rolePermissions) {
            $role = Role::firstOrCreate(['name' => $roleName, 'guard_name' => 'web']);
            $role->syncPermissions($rolePermissions);
        }

        // Criar usuários de teste
        $usuarios = [
            ['name' => 'Admin Provincial', 'email' => 'admin@zaire.gov.ao', 'role' => 'Admin Provincial'],
            ['name' => 'Gestor de Logística', 'email' => 'gestor@zaire.gov.ao', 'role' => 'Gestor'],
            ['name' => 'Supervisor Regional', 'email' => 'supervisor@zaire.gov.ao', 'role' => 'Supervisor'],
            ['name' => 'Fiscal de Campo', 'email' => 'fiscal@zaire.gov.ao', 'role' => 'Fiscal'],
            ['name' => 'Operador de Posto', 'email' => 'operador@zaire.gov.ao', 'role' => 'Operador'],
        ];

        foreach ($usuarios as $dados) {
            $user = User::firstOrCreate(
                ['email' => $dados['email']],
                [
                    'name' => $dados['name'],
                    'password' => bcrypt('password'),
                ]
            );
            $user->syncRoles($dados['role']);
        }
    }
}
