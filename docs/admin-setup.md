# Setting up the admin page

The admin page lives at `/admin/` on the live site, for example `https://sandheerefashion.com/admin/`.
It only works on the live site after this change is merged into `main`.

There are two ways to sign in. Option A works straight away. Option B lets the owner sign in with a
username and password, with no GitHub account, and takes about 15 minutes to set up once.

## Option A: sign in with a GitHub access token (works today)

Good for you (ALi), or for the owner if he has a GitHub account with access to the repository.

1. On GitHub, open **Settings > Developer settings > Personal access tokens > Fine-grained tokens**
   and choose **Generate new token**.
2. Name it "Sandheere admin". Set an expiry date. Under **Repository access**, choose
   **Only select repositories** and pick `sandheere-fashion-website`.
3. Under **Permissions > Repository permissions**, set **Contents** to **Read and write**.
   Leave everything else as it is.
4. Generate the token and copy it.
5. Open `/admin/` on the site, choose **Sign In Using Access Token** and paste it.

The browser remembers the sign-in. Keep the token private: anyone with it can change the website.

## Option B: username and password for the owner (no GitHub account needed)

This uses Sveltia CMS Additions, a small free service that runs in your Cloudflare account and
signs people in on the site's behalf.

1. Open https://github.com/sveltia/sveltia-cms-additions and press **Deploy to Cloudflare**.
   It asks for one value, `ADMIN_SECRET`. Make a long random password for it (a password manager
   can generate one) and keep it safe. It unlocks the setup wizard.
2. When it finishes, copy the Worker's address, which looks like
   `https://sveltia-cms-additions.<something>.workers.dev`, and send it to Claude. Claude adds it
   to `public/admin/config.yml`. In that file, the two commented lines `auth_type: additions`
   and `base_url:` get turned on.
3. Once that change is live, open `/admin/`, choose **Use Admin Secret** and paste the secret.
   The wizard:
   - creates your admin account;
   - registers a GitHub App for the site and asks you to install it. Choose
     **Only select repositories** and pick `sandheere-fashion-website`.
4. Sign in with your admin account. Open **Administration > Users** and add the owner with a
   username and password, as an editor.
5. Send the owner the `/admin/` link with his username and password.

Safety checklist (from the Sveltia setup guide):

- Turn on two-factor sign-in for your Cloudflare and GitHub accounts.
- Keep `ADMIN_SECRET` only in a password manager.
- Install the GitHub App on this one repository only.
- In the repository settings, add a ruleset for `main` that blocks force pushes and deletion.

## How it behaves

- Saving a design or collection makes a commit to `main`. Cloudflare rebuilds and the change is
  live about a minute later.
- Photos are shrunk to WebP (up to 1400 pixels wide) in the browser before upload, so photos
  straight from a phone are fine.
- Deleting a design removes it from the site. Its photo stays in `src/assets/designs/` and can be
  removed later from the admin page's asset list.
- Collections can't be deleted from the admin page, because designs point to them. Ask a developer
  to remove one.
