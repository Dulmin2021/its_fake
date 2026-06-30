const params = new URLSearchParams(location.search);
const os = params.get('os') || 'windows';

const screen = document.getElementById(os + '-screen');
if (screen) {
  screen.style.display = 'flex';
}

if (os === 'windows') {
  let pct = 0;
  const winPct = document.getElementById('win-pct');
  const inc = () => {
    if (pct < 100 && winPct) {
      pct += Math.random() < 0.3 ? 0 : (Math.random() * 1.5 | 0) + 1;
      if (pct > 100) pct = 100;
      winPct.textContent = `Working on updates ${pct}% complete.`;
    }
  };
  setInterval(inc, 1200);
}

if (os === 'linux') {
  const packages = [
    'libssl3', 'curl', 'wget', 'python3', 'gcc', 'make', 'vim', 'git',
    'openssh-server', 'ufw', 'htop', 'tmux', 'zsh', 'build-essential',
    'libc6', 'libgcc-s1', 'libstdc++6', 'linux-headers-generic',
    'ubuntu-advantage-tools', 'snapd', 'systemd', 'dbus', 'plymouth',
    'grub-pc', 'initramfs-tools', 'linux-image-6.5.0-44-generic',
    'apt', 'dpkg', 'tar', 'gzip', 'util-linux', 'coreutils', 'bash'
  ];
  const logEl = document.getElementById('linux-log');
  const linuxBar = document.getElementById('linux-bar');
  const linuxPct = document.getElementById('linux-pct');
  let pct = 0;
  let pkgIdx = 0;

  const logMessages = [
    { text: 'Reading package lists...', cls: 'log-default' },
    { text: 'Building dependency tree', cls: 'log-default' },
    { text: 'Reading state information...', cls: 'log-default' },
    { text: 'Calculating upgrade...', cls: 'log-default' },
    { text: 'The following packages will be upgraded:', cls: 'log-info' }
  ];

  let msgIdx = 0;
  const addLine = (text, cls) => {
    if (!logEl) return;
    const div = document.createElement('div');
    div.className = 'log-line ' + cls;
    div.textContent = text;
    logEl.appendChild(div);
    logEl.scrollTop = logEl.scrollHeight;
    while (logEl.children.length > 40) {
      logEl.removeChild(logEl.firstChild);
    }
  };

  const initInterval = setInterval(() => {
    if (msgIdx < logMessages.length) {
      addLine(logMessages[msgIdx].text, logMessages[msgIdx].cls);
      msgIdx++;
    } else {
      clearInterval(initInterval);
      startPackages();
    }
  }, 400);

  const startPackages = () => {
    const pkgInterval = setInterval(() => {
      if (pkgIdx < packages.length) {
        const pkg = packages[pkgIdx];
        addLine(`Get:${pkgIdx + 1} http://archive.ubuntu.com/ubuntu jammy-updates/main amd64 ${pkg}`, 'log-pkg');
        setTimeout(() => {
          addLine(`Unpacking ${pkg} ...`, 'log-default');
          setTimeout(() => {
            addLine(`Setting up ${pkg} ... [ OK ]`, 'log-ok');
          }, 180);
        }, 120);
        pct = Math.round((pkgIdx / packages.length) * 100);
        if (linuxBar) linuxBar.style.width = pct + '%';
        if (linuxPct) linuxPct.textContent = pct + '%';
        pkgIdx++;
      } else {
        clearInterval(pkgInterval);
        addLine('Running post-upgrade hooks...', 'log-warn');
        setTimeout(() => {
          addLine('update-initramfs: Generating /boot/initrd.img', 'log-default');
          addLine('Processing triggers for systemd...', 'log-default');
          addLine('Done. System update complete!', 'log-ok');
          if (linuxBar) linuxBar.style.width = '100%';
          if (linuxPct) linuxPct.textContent = '100%';
        }, 1000);
      }
    }, 600);
  };
}

if (os === 'mac') {
  const bar = document.getElementById('mac-bar');
  const pctEl = document.getElementById('mac-pct');
  let pct = 0;
  const msgs = [
    'About 15 minutes remaining…',
    'About 12 minutes remaining…',
    'About 9 minutes remaining…',
    'About 6 minutes remaining…',
    'About 3 minutes remaining…',
    'Less than a minute remaining…',
    'Finishing up…'
  ];

  const tick = () => {
    if (pct < 100 && bar && pctEl) {
      pct += Math.floor(Math.random() * 3) + 1;
      if (pct > 100) pct = 100;
      bar.style.width = pct + '%';
      const mIdx = Math.min(Math.floor(pct / 15), msgs.length - 1);
      pctEl.textContent = msgs[mIdx];
    }
  };
  setInterval(tick, 1800);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
}

document.getElementById('fullscreen-btn')?.addEventListener('click', toggleFullscreen);

document.addEventListener('fullscreenchange', () => {
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  if (!fullscreenBtn) return;

  if (document.fullscreenElement) {
    fullscreenBtn.style.display = 'none';
  } else {
    fullscreenBtn.style.display = 'block';
  if (!document.fullscreenElement) {
      fullscreenBtn.textContent = '⛶ Fullscreen';
    }
  }
});
