# Camera Event Manager App for Home Assistant OS

Camera Event Manager discovers Home Assistant cameras and sensors, runs monitoring
rules and keeps a private archive of snapshots. It uses the Home Assistant login
through Ingress. The App runs independently of Home Assistant Core.

[Add the App repository to Home Assistant](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fgnusma%2FHA-Camera-Event-Manager-Apps)

1. Use Home Assistant OS with Core and Supervisor 2026.12.0 or newer.
2. In **Settings → Apps**, install **Camera Event Manager** from this repository.
   Supervisor builds its image on the Home Assistant host.
3. Choose **Start** and then **Open Web UI**. Enable **Show in sidebar** to
   open Camera Event Manager from Home Assistant's menu. The App is admin-only.
4. Enable **Auto update** to receive future compatible App updates. Install and
   update operations for the standalone App use Supervisor and its own container.

Existing `0.9.3` App users should back up before choosing the first standalone
update manually. Keep the same App installation so Supervisor keeps its data.
For a different App installation, enable **Restore archive backup** only after staging
the verified `import` directory. See the [installation and migration guide](https://github.com/gnusma/HA-Camera-Event-Manager/blob/main/docs/HAOS_APP_MIGRATION.md#standalone-app-094-or-later).

SMTP is optional. Configure a TLS or STARTTLS destination in the App, then
select it in Monitoring Profiles. Android links open events inside Home
Assistant. Background notification images are unavailable in standalone mode.

For troubleshooting, open **Settings → Download current diagnostic log** inside
Camera Event Manager. Download it before restarting the App. It holds up to
1,000 records from the current run.

On mobile, use the bottom navigation for the main views and **More** for the
other sections. On desktop, the sections appear in the sidebar.

Thumbnail batches run daily and with **Refresh discovery**. The toolbar shows
progress. Local, mains-powered profiles can request a new still. To confirm
additional local mains cameras, use **Cameras → Camera preview sources**.
Other cameras can use archived frames without waking the device.

Open **More → Camera Snapshots** on mobile or **Camera Snapshots** in the
desktop sidebar to see all discovered cameras. Search by name or entity ID,
or filter to cameras with a saved source or cameras that need setup.
Choose **Set up source** or **Manage source** on the camera's row. For a
camera with **Discovered URLs**, test those first. Choose one discovered
URL to enter its sign-in. For a
custom JPEG endpoint, choose **Full HTTP(S) URL**, enter the address and
sign-in, then choose **Test URL and save**. **Batch setup** groups known
recorder channels and supports manual multi-channel mapping. For RTSP fallback, select
a camera already configured with an RTSP stream in Home Assistant and check
the fallback option. For example, use the Generic Camera integration with
only the Stream Source URL. The tester saves verified methods and shows a
JPEG preview and the last verification time. Check the scene, then choose
the **Verified snapshot** source in Quick Setup or **Verified camera
snapshots** in Advanced Setup.

Use **Save the verified source and sign-in for each camera** to remember
HTTP credentials for future captures. Clear the option for a test only.
Select **Test saved sign-in** beside a saved camera to check its credentials
without entering them again.

**Notification Recipients** groups mobile push, email and other destinations.
**Use in profile** selects a destination in a new disabled draft. Review
registered Companion devices and unavailable destinations in their own lists.

**Quick Setup** guides one local, always-powered camera, an On/Off sensor and
a push destination through setup, explicit tests and review. Search the
camera and sensor lists by part of a name or entity ID. Use the saved
thumbnails in the camera picker to identify cameras. Save a disabled
draft before choosing **Enable monitoring**. **Advanced Setup** opens all 12
steps for other profile types.

Use **Add trigger** in Quick Setup to include additional sensors. Each
trigger has its own transition and event label. An always-powered camera
uses three stills by default. Choose a verified HTTP source if available,
then test capture and push before enabling the profile.

Open **Profiles** to manage saved profiles. **Test profile** runs the saved
capture sequence and submits labeled tests to configured destinations when
allowed by pauses and quiet hours. **Open test event** shows the saved images
and delivery attempts. **Edit profile** opens the same setup form with saved
settings. Apply the saved revision explicitly to use it for monitoring.
**Delete profile** stops its rule and keeps its saved events and snapshots.
