import { Head, useForm } from '@inertiajs/react';
import { Fuel, LoaderCircle, Lock, Mail } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout title="Acesse a Plataforma" description="Entre com suas credenciais oficiais para continuar">
            <Head title="Entrar" />

            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="grid gap-5">
                    {/* Email */}
                    <div className="grid gap-2">
                        <Label htmlFor="email" className="text-slate-700 font-medium">Endereço de Email</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="email"
                                type="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="seu.email@gov.ao"
                                className="pl-10 h-11 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                        <InputError message={errors.email} />
                    </div>

                    {/* Senha */}
                    <div className="grid gap-2">
                        <div className="flex items-center">
                            <Label htmlFor="password" className="text-slate-700 font-medium">Palavra-passe</Label>
                            {canResetPassword && (
                                <TextLink href={route('password.request')} className="ml-auto text-sm text-blue-600 hover:text-blue-700" tabIndex={5}>
                                    Esqueceu a senha?
                                </TextLink>
                            )}
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="password"
                                type="password"
                                required
                                tabIndex={2}
                                autoComplete="current-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="••••••••"
                                className="pl-10 h-11 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                        <InputError message={errors.password} />
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center space-x-3">
                        <Checkbox
                            id="remember"
                            name="remember"
                            tabIndex={3}
                            checked={data.remember}
                            onCheckedChange={(checked) => setData('remember', checked as boolean)}
                        />
                        <Label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">Manter sessão iniciada</Label>
                    </div>

                    {/* Botão entrar */}
                    <Button
                        type="submit"
                        className="mt-2 w-full h-11 text-base font-semibold"
                        tabIndex={4}
                        disabled={processing}
                        style={{
                            background: 'linear-gradient(135deg, #1e3a5f 0%, #2a4a73 100%)',
                        }}
                    >
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin mr-2" />}
                        Entrar na Plataforma
                    </Button>
                </div>

                {/* Divider */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-[#f8fafc] px-3 text-slate-400">Acesso Restrito</span>
                    </div>
                </div>

                {/* Contas de teste */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contas de Demonstração</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                        <button
                            type="button"
                            onClick={() => setData({ email: 'admin@zaire.gov.ao', password: 'password', remember: false })}
                            className="flex items-center gap-2 rounded-lg border border-slate-200 p-2.5 hover:border-blue-400 hover:bg-blue-50 transition-colors text-left"
                        >
                            <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                <Fuel className="h-3 w-3 text-blue-600" />
                            </div>
                            <div className="min-w-0">
                                <p className="font-medium text-slate-700 truncate">Admin Provincial</p>
                                <p className="text-slate-400 truncate">admin@zaire.gov.ao</p>
                            </div>
                        </button>
                        <button
                            type="button"
                            onClick={() => setData({ email: 'fiscal@zaire.gov.ao', password: 'password', remember: false })}
                            className="flex items-center gap-2 rounded-lg border border-slate-200 p-2.5 hover:border-blue-400 hover:bg-blue-50 transition-colors text-left"
                        >
                            <div className="h-6 w-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                                <Fuel className="h-3 w-3 text-amber-600" />
                            </div>
                            <div className="min-w-0">
                                <p className="font-medium text-slate-700 truncate">Fiscal de Campo</p>
                                <p className="text-slate-400 truncate">fiscal@zaire.gov.ao</p>
                            </div>
                        </button>
                    </div>
                </div>

                <div className="text-muted-foreground text-center text-sm">
                    Não possui uma conta?{' '}
                    <TextLink href={route('register')} tabIndex={5} className="text-blue-600 hover:text-blue-700">
                        Solicitar acesso
                    </TextLink>
                </div>
            </form>

            {status && <div className="mt-4 rounded-lg bg-green-50 border border-green-200 p-3 text-center text-sm font-medium text-green-700">{status}</div>}
        </AuthLayout>
    );
}
