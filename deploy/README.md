# Self-hosted portfolio

The production build uses relative URLs so it can run on a project path or a domain root. The Pages branch and the self-hosted release are independent. Updating one does not update the other.

## Publish

Use PowerShell 7 with the existing trusted SSH alias for the Linux host. The host runs Docker Compose and needs curl and Python 3. Create a release from the repository root.

```powershell
npm.cmd test -- --watchAll=false --runInBand
npm.cmd run build
./deploy/publish.ps1 -HostAlias <host>
```

The script uploads the built assets and the deployment files into a new directory under `~/sites/ryanfang.cc.cd/releases`. It omits source maps and the Pages CNAME file. It adds a local traffic counter to the HTML copy on the server. The container runs as the deploying user and only writes to a temporary directory and the private counts directory. The web root contains only assets for the public site.

## Routing and verification

Cloudflare handles public HTTPS for `ryanfang.cc.cd` and redirects HTTP to HTTPS. A proxied root record points to the portfolio tunnel. The tunnel forwards requests to `http://127.0.0.1:8443` over the server's loopback interface. Keep this listener private and leave host ports 80 and 443 available for other services. Regular website releases leave the tunnel and DNS in place.

The systemd service `ryan-portfolio-tunnel` runs independently of Compose. Only the tunnel's own credentials belong in the private `connector` directory, outside the web root. Keep Cloudflare account credentials off the server. Check the connector and origin on the host with these commands.

```sh
systemctl is-active ryan-portfolio-tunnel
curl -fsS http://127.0.0.1:20991/ready
curl -fsSI http://127.0.0.1:8443/
```

To preview privately, open a local forward and visit `http://127.0.0.1:18443/` on the same computer.

```sh
ssh -N -L 127.0.0.1:18443:127.0.0.1:8443 <host>
```

After a routing change, check that `http://ryanfang.cc.cd/` redirects to HTTPS and that `https://ryanfang.cc.cd/visits.js` returns the counter script. HTML uses `no-cache` for revalidation and `no-transform` to keep proxies from adding another analytics script. Only files under `/static/` have content hashes. The `/_count/` endpoint must accept same-origin POST requests.

## Traffic report

On the server run the following command. Add `--json` for machine-readable output.

```sh
cd ~/sites/ryanfang.cc.cd
python3 current/report.py --days 30
```

Page views count visible page loads, including refreshes. A project view requires at least half its heading to stay in view for one second and counts at most once per load. Outbound clicks count links to GitHub or LinkedIn. The source is a broad category derived in the browser. Direct includes visits without referrer information.

The first-party counter skips browser privacy opt-outs. It sends no cookies or referrer URL. Each line in the private UTC daily files contains one allowed event name. The report is only available on the server. Counts are estimates. They include manual previews and can miss blocked requests or repeated views of a project in the same session. They do not measure unique people. The counts directory persists across releases.

## Rollback

Run `sh releases/<previous-release>/release.sh <previous-release>` from `~/sites/ryanfang.cc.cd` on the server. The script checks the configuration before starting the service and updates the current release link after a successful health check. This action leaves DNS, other Compose projects and the traffic directory in place.
