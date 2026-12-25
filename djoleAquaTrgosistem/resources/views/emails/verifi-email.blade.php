<!DOCTYPE html>
<html lang="sr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Potvrda email adrese - Aqua Trgosistem</title>
</head>

<body
    style="margin:0; padding:0; background-color:#f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#1e293b; -webkit-font-smoothing:antialiased;">
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
        style="background-color:#f8fafc; padding: 36px 16px;">
        <tr>
            <td align="center">
                <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
                    style="max-width: 580px; background-color:#ffffff; border-radius:16px; border:1px solid #e2e8f0; overflow:hidden; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);">

                    <!-- Gornji beli header sa logotipom -->
                    <tr>
                        <td align="center"
                            style="background-color:#ffffff; padding: 24px 32px 20px; border-bottom:1px solid #e2e8f0;">
                            <a href="{{ config('app.url') }}" style="text-decoration:none; display:inline-block;">
                                <img src="{{ asset('./public/images/logo vektor.png') }}"
                                    alt="Aqua Trgosistem - Gvožđara" style="height: 46px; width: auto; display:block;">
                            </a>
                        </td>
                    </tr>

                    <!-- Tamnoplava akcent traka kao na sajtu -->
                    <tr>
                        <td align="center" style="background-color:#0f172a; padding: 10px 24px;">
                            <span
                                style="color:#ffffff; font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase;">
                                Verifikacija korisničkog naloga
                            </span>
                        </td>
                    </tr>

                    <!-- Glavni sadržaj -->
                    <tr>
                        <td style="padding: 36px 32px 28px;">
                            <h1
                                style="margin:0 0 14px; font-size:21px; font-weight:700; color:#0f172a; line-height:1.3;">
                                Zdravo {{ $user->first_name ?? 'poštovani' }}!
                            </h1>

                            <p style="margin:0 0 16px; font-size:15px; line-height:1.65; color:#475569;">
                                Hvala vam što ste se registrovali na <strong style="color:#0f172a;">Aqua
                                    Trgosistem</strong> online prodavnicu. Vaš nalog je uspešno kreiran.
                            </p>

                            <p style="margin:0 0 26px; font-size:15px; line-height:1.65; color:#475569;">
                                Kliknite na dugme ispod kako biste potvrdili svoju email adresu i omogućili poručivanje
                                alata, opreme i materijala:
                            </p>

                            <!-- Dugme -->
                            <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
                                style="margin: 0 0 28px;">
                                <tr>
                                    <td align="center">
                                        <a href="{{ $url }}"
                                            style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; font-weight:700; font-size:15px; padding: 14px 32px; border-radius:12px;">
                                            Potvrdi email adresu
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <!-- Info kutija -->
                            <div
                                style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding: 14px 18px; margin-bottom:24px;">
                                <p style="margin:0; font-size:13px; line-height:1.55; color:#64748b;">
                                    <strong style="color:#334155;">Napomena:</strong> Ovaj verifikacioni link važi
                                    narednih <strong>60 minuta</strong>. Ukoliko niste vi kreirali nalog na našem sajtu,
                                    slobodno ignorišite ovu poruku.
                                </p>
                            </div>

                            <!-- Rezervni link -->
                            <div style="border-top:1px solid #f1f5f9; padding-top:18px;">
                                <p style="margin:0 0 6px; font-size:12px; color:#94a3b8;">
                                    Ako dugme iznad ne radi, kopirajte i nalepite sledeći link u vaš pretraživač:
                                </p>
                                <p
                                    style="margin:0; font-size:11px; line-height:1.5; word-break:break-all; color:#2563eb;">
                                    <a href="{{ $url }}"
                                        style="color:#2563eb; text-decoration:underline;">{{ $url }}</a>
                                </p>
                            </div>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td
                            style="background-color:#f1f5f9; border-top:1px solid #e2e8f0; padding: 20px 32px; text-align:center;">
                            <p style="margin:0 0 4px; font-size:13px; font-weight:700; color:#334155;">
                                Aqua Trgosistem • Gvožđara
                            </p>
                            <p style="margin:0; font-size:12px; color:#64748b;">
                                © {{ date('Y') }} Aqua Trgosistem. Sva prava zadržana.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>

</html>