// Lanceur portable de Malik.
//
// Sert le dossier « app » voisin sur un port local, puis ouvre le navigateur
// en mode fenêtre applicative. Une icône dans la zone de notification permet
// de rouvrir la fenêtre ou de quitter proprement.
//
// Choix techniques, et pourquoi :
//
//  - TcpListener plutôt que HttpListener : ce dernier exige une réservation
//    d'URL (netsh) ou des droits administrateur. Sur une clé USB, chez
//    quelqu'un d'autre, c'est rédhibitoire. Un serveur HTTP minimal sur
//    TcpListener en 127.0.0.1 ne demande aucun privilège.
//
//  - Compilé avec le csc livré avec Windows, contre .NET Framework 4, présent
//    sur toute machine depuis Windows 8. Aucune dépendance à installer,
//    exécutable de quelques dizaines de kilo-octets.
//
//  - Écoute sur 127.0.0.1 uniquement : rien n'est exposé au réseau local.
//
// Compilation : voir scripts/build-portable.mjs

using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace Malik
{
    static class Programme
    {
        const int PortPrefere = 5180;
        const int PortMax = 5220;

        static string racine;
        static int port;
        static TcpListener listener;
        static volatile bool actif = true;
        static NotifyIcon icone;

        [STAThread]
        static void Main()
        {
            string dossierExe = Path.GetDirectoryName(Application.ExecutablePath);
            racine = Path.Combine(dossierExe, "app");

            if (!File.Exists(Path.Combine(racine, "index.html")))
            {
                MessageBox.Show(
                    "Le dossier « app » est introuvable à côté de Malik.exe.\n\n" +
                    "Garde Malik.exe et le dossier app ensemble : c'est ce couple qui constitue la version portable.",
                    "Malik", MessageBoxButtons.OK, MessageBoxIcon.Error);
                return;
            }

            if (!DemarrerServeur())
            {
                MessageBox.Show(
                    "Aucun port libre trouvé entre " + PortPrefere + " et " + PortMax + ".",
                    "Malik", MessageBoxButtons.OK, MessageBoxIcon.Error);
                return;
            }

            InstallerIcone();
            OuvrirNavigateur();

            Application.Run();

            actif = false;
            try { listener.Stop(); } catch { }
            if (icone != null) icone.Dispose();
        }

        // -------------------------------------------------------------- serveur

        static bool DemarrerServeur()
        {
            for (int p = PortPrefere; p <= PortMax; p++)
            {
                try
                {
                    listener = new TcpListener(IPAddress.Loopback, p);
                    listener.Start();
                    port = p;

                    Thread t = new Thread(BoucleAcceptation);
                    t.IsBackground = true;
                    t.Start();
                    return true;
                }
                catch (SocketException)
                {
                    // Port occupé : on essaie le suivant.
                }
            }
            return false;
        }

        static void BoucleAcceptation()
        {
            while (actif)
            {
                try
                {
                    TcpClient client = listener.AcceptTcpClient();
                    ThreadPool.QueueUserWorkItem(TraiterClient, client);
                }
                catch
                {
                    if (!actif) return;
                }
            }
        }

        static void TraiterClient(object etat)
        {
            TcpClient client = (TcpClient)etat;
            try
            {
                client.NoDelay = true;
                using (NetworkStream flux = client.GetStream())
                {
                    flux.ReadTimeout = 15000;
                    flux.WriteTimeout = 60000;

                    string ligne = LireLigne(flux);
                    if (string.IsNullOrEmpty(ligne)) return;

                    // On ignore les en-têtes : ce serveur ne sert que des fichiers.
                    while (true)
                    {
                        string h = LireLigne(flux);
                        if (h == null || h.Length == 0) break;
                    }

                    string[] parties = ligne.Split(' ');
                    if (parties.Length < 2) { Repondre(flux, 400, "text/plain", Encoding.UTF8.GetBytes("Requete invalide")); return; }

                    string methode = parties[0];
                    string chemin = parties[1];

                    if (methode != "GET" && methode != "HEAD")
                    {
                        Repondre(flux, 405, "text/plain", Encoding.UTF8.GetBytes("Methode non autorisee"));
                        return;
                    }

                    int q = chemin.IndexOf('?');
                    if (q >= 0) chemin = chemin.Substring(0, q);
                    chemin = Uri.UnescapeDataString(chemin);

                    ServirFichier(flux, chemin, methode == "HEAD");
                }
            }
            catch
            {
                // Connexion coupée par le navigateur : rien à signaler.
            }
            finally
            {
                try { client.Close(); } catch { }
            }
        }

        static string LireLigne(Stream flux)
        {
            StringBuilder sb = new StringBuilder();
            int c;
            while ((c = flux.ReadByte()) != -1)
            {
                if (c == '\n') break;
                if (c != '\r') sb.Append((char)c);
                if (sb.Length > 8192) break;
            }
            if (c == -1 && sb.Length == 0) return null;
            return sb.ToString();
        }

        static void ServirFichier(Stream flux, string chemin, bool seulementEntetes)
        {
            if (chemin == "/") chemin = "/index.html";

            string relatif = chemin.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
            string complet = Path.GetFullPath(Path.Combine(racine, relatif));

            // Garde-fou : interdire toute sortie du dossier app.
            string racineNormalisee = Path.GetFullPath(racine);
            if (!complet.StartsWith(racineNormalisee, StringComparison.OrdinalIgnoreCase))
            {
                Repondre(flux, 403, "text/plain", Encoding.UTF8.GetBytes("Acces refuse"));
                return;
            }

            // Application monopage : une route inconnue sans extension renvoie
            // index.html, et c'est React Router qui décide de la suite.
            if (!File.Exists(complet))
            {
                if (Path.GetExtension(complet).Length == 0)
                    complet = Path.Combine(racineNormalisee, "index.html");
                else
                {
                    Repondre(flux, 404, "text/plain", Encoding.UTF8.GetBytes("Introuvable"));
                    return;
                }
            }

            byte[] contenu = File.ReadAllBytes(complet);
            Repondre(flux, 200, TypeMime(Path.GetExtension(complet)), contenu, seulementEntetes);
        }

        static void Repondre(Stream flux, int code, string type, byte[] corps)
        {
            Repondre(flux, code, type, corps, false);
        }

        static void Repondre(Stream flux, int code, string type, byte[] corps, bool seulementEntetes)
        {
            string texte = code == 200 ? "OK" : code == 404 ? "Not Found" : code == 403 ? "Forbidden" : code == 405 ? "Method Not Allowed" : "Bad Request";

            StringBuilder e = new StringBuilder();
            e.Append("HTTP/1.1 ").Append(code).Append(' ').Append(texte).Append("\r\n");
            e.Append("Content-Type: ").Append(type).Append("\r\n");
            e.Append("Content-Length: ").Append(corps.Length).Append("\r\n");
            // Le contenu ne change pas d'une session à l'autre, mais on évite
            // qu'un cache navigateur masque une mise à jour du dossier app.
            e.Append("Cache-Control: no-cache\r\n");
            e.Append("Connection: close\r\n\r\n");

            byte[] entetes = Encoding.ASCII.GetBytes(e.ToString());
            flux.Write(entetes, 0, entetes.Length);
            if (!seulementEntetes) flux.Write(corps, 0, corps.Length);
            flux.Flush();
        }

        static string TypeMime(string ext)
        {
            switch (ext.ToLowerInvariant())
            {
                case ".html": return "text/html; charset=utf-8";
                case ".js": return "text/javascript; charset=utf-8";
                case ".mjs": return "text/javascript; charset=utf-8";
                case ".css": return "text/css; charset=utf-8";
                case ".json": return "application/json; charset=utf-8";
                case ".webmanifest": return "application/manifest+json; charset=utf-8";
                case ".svg": return "image/svg+xml";
                case ".png": return "image/png";
                case ".jpg":
                case ".jpeg": return "image/jpeg";
                case ".ico": return "image/x-icon";
                case ".woff2": return "font/woff2";
                case ".woff": return "font/woff";
                case ".ttf": return "font/ttf";
                case ".mp3": return "audio/mpeg";
                case ".txt": return "text/plain; charset=utf-8";
                default: return "application/octet-stream";
            }
        }

        // ------------------------------------------------------------ interface

        static string Url { get { return "http://localhost:" + port + "/"; } }

        static void InstallerIcone()
        {
            icone = new NotifyIcon();
            icone.Icon = ChargerIcone();
            icone.Text = "Malik — " + Url;
            icone.Visible = true;

            ContextMenu menu = new ContextMenu();
            menu.MenuItems.Add(new MenuItem("Ouvrir Malik", delegate { OuvrirNavigateur(); }));
            menu.MenuItems.Add(new MenuItem("-"));
            menu.MenuItems.Add(new MenuItem("À propos", delegate {
                MessageBox.Show(
                    "Malik tourne sur cet appareil, en local.\n\n" +
                    "Adresse : " + Url + "\n" +
                    "Dossier : " + racine + "\n\n" +
                    "Aucune donnée ne quitte cette machine, hormis les récitations audio et les commentaires (tafsir), qui nécessitent une connexion la première fois.",
                    "Malik", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }));
            menu.MenuItems.Add(new MenuItem("-"));
            menu.MenuItems.Add(new MenuItem("Quitter", delegate { Application.Exit(); }));
            icone.ContextMenu = menu;

            icone.DoubleClick += delegate { OuvrirNavigateur(); };

            icone.BalloonTipTitle = "Malik est lancé";
            icone.BalloonTipText = "L'application s'ouvre dans ton navigateur. Ferme depuis cette icône.";
            icone.ShowBalloonTip(4000);
        }

        static Icon ChargerIcone()
        {
            try
            {
                string ico = Path.Combine(Path.GetDirectoryName(Application.ExecutablePath), "app", "favicon.ico");
                if (File.Exists(ico)) return new Icon(ico);
            }
            catch { }
            return SystemIcons.Application;
        }

        /// <summary>
        /// Ouvre l'application. On privilégie le mode « fenêtre applicative »
        /// d'Edge ou Chrome : pas de barre d'adresse ni d'onglets, on ne
        /// distingue plus une page web d'un logiciel installé.
        /// </summary>
        static void OuvrirNavigateur()
        {
            string[] navigateurs = new string[] {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe")
            };

            foreach (string n in navigateurs)
            {
                if (!File.Exists(n)) continue;
                try
                {
                    Process.Start(new ProcessStartInfo(n, "--app=" + Url + " --window-size=1280,900"));
                    return;
                }
                catch { }
            }

            // À défaut, le navigateur par défaut du système.
            try { Process.Start(Url); }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Impossible d'ouvrir le navigateur.\n\nOuvre cette adresse toi-même :\n" + Url +
                    "\n\n(" + ex.Message + ")",
                    "Malik", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
    }
}
