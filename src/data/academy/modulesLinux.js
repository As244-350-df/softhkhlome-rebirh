import { createLesson } from './curriculumSchema.js'
import { CS_LINUX_PROCESSES_SIGNALS_SOCKETS } from './refCSLessons.js'

const L_LINUX_INODES_PERMS = createLesson({
  slug: 'linux-permissions-inodes-and-processes',
  title: 'Inodes, Open File Descriptors (`lsof +L1`), POSIX Permissions & Special Bits',
  titleEn: 'Inodes, Open File Descriptors (`lsof +L1`), POSIX Permissions & Special Bits',
  level: 'Intermediate',
  duration: '34 min',
  sandboxType: 'javascript',
  introduction:
    'Kuti mukhale Senior Backend Engineer, DevOps kapena SRE, muyenera kumvetsa Linux mpaka pansi: POSIX octal permissions (`755`, `640`, `4755`, `1777`), `umask`, Inodes, ndi chifukwa chomwe `rm app.log` siyimasula disk space ngati server ikadali ndi open File Descriptor.',
  introEn:
    'Mastering Linux storage and security internals is non-negotiable for backend, DevOps, and SRE engineers: decode POSIX octal bitmasks (`setuid`, Sticky Bit), `umask`, Inode reference counting, and open File Descriptors (`lsof +L1`).',
  objectives: [
    'Kuwerenga POSIX modes (`755`, `640`, `4755`, `1777`) ndi special permission bits.',
    'Kudziwa chifukwa chomwe `rm` siyimasula disk blocks mpaka File Descriptor yatsekedwa.',
    'Kuwerengera effective permissions kuchokera ku `umask 027`.'
  ],
  objectivesEn: [
    'Decode 4-digit POSIX octal modes (`rwx`, `umask`, `setuid`, `setgid`, Sticky Bit).',
    'Diagnose 100% full disks caused by unlinked open files (`lsof +L1`) or exhausted Inodes (`df -i`).',
    'Calculate newly created file and directory modes cleanly from `umask` masks.'
  ],
  prerequisites: ['Processes, Memory & Permissions'],
  explanationSections: [
    {
      heading: 'Deleted Log Files Zomwe Zidakhalabe mu Disk (`lsof +L1`)',
      headingEn: 'Why Deleting an Open Log File Does Not Free Disk Space (`lsof +L1`)',
      body: 'Inode iliyonse pa Linux imasunga link count ndi open File Descriptor count. Ngati muchita `rm /var/log/api.log` pamene Node/Nginx ikulemberabe, dzina lachoka mu directory koma blocks sizimasulidwa mpaka process itatseka FD! M’malo mwa `rm`, gwiritsani ntchito `truncate -s 0 /var/log/api.log`.',
      bodyEn:
        'A Linux Inode releases its disk blocks only when BOTH directory link count and open File Descriptor count reach 0. Unlinking an active log with `rm` leaves space trapped until daemon restart (`lsof +L1`); use `truncate -s 0` instead.'
    }
  ],
  terminology: [
    { term: 'Inode', english: 'Index Node', chichewa: 'Data structure ya Linux yosunga metadata ndi ma disk blocks a file (dzina limakhala mu directory).' },
    { term: 'Sticky Bit (1xxx)', english: 'Restricted Deletion Flag', chichewa: 'Bit ya pa `/tmp` (`1777`) yomwe imaletsa user wina kufufuta file ya mzake.' }
  ],
  syntaxNotes: 'chmod 0750 deploy.sh | umask 027 | lsof +L1 | df -ih',
  syntaxNotesEn: 'Avoid `chmod 777`; prefer group least privilege (`0750` scripts, `0640` configs) and `umask 027`.',
  codeExample: `function decodeOctal(octalStr) {
  const map = { 7: "rwx", 6: "rw-", 5: "r-x", 4: "r--", 3: "-wx", 2: "-w-", 1: "--x", 0: "---" };
  const clean = octalStr.padStart(4, "0");
  const special = Number(clean[0]);
  const [u, g, o] = clean.slice(1).split("").map(Number);
  return {
    octal: clean,
    symbolic: map[u] + map[g] + map[o],
    setuid: Boolean(special & 4),
    setgid: Boolean(special & 2),
    stickyBit: Boolean(special & 1)
  };
}

console.log("0755:", decodeOctal("755"));
console.log("0640:", decodeOctal("640"));
console.log("1777 (/tmp):", decodeOctal("1777"));`,
  lineByLine: [
    {
      line: 'Boolean(special & 1)',
      meaning: 'Sticky bit (1777 pa `/tmp`): owner yekha kapena root angathe kufufuta file yake.',
      meaningEn: 'Sticky bit prevents non-owners from deleting or renaming others’ files in shared directories.'
    }
  ],
  expectedOutput: `0755: {"octal":"0755","symbolic":"rwxr-xr-x","setuid":false,"setgid":false,"stickyBit":false}
0640: {"octal":"0640","symbolic":"rw-r-----","setuid":false,"setgid":false,"stickyBit":false}
1777 (/tmp): {"octal":"1777","symbolic":"rwxrwxrwt",...,"stickyBit":true}`,
  practicalDemo: {
    scenarioTitle: 'Effective Permission Under `umask 027`',
    scenarioTitleEn: 'Calculating Default Permissions from `umask 027`',
    steps: ['Files zimayamba ndi `666`; Directories zimayamba ndi `777`.', 'Chotsani umask bits: `mode & ~umask`.'],
    stepsEn: ['Start with `666` (files) or `777` (dirs) and bitwise-AND with `~umask`.'],
    code: `console.log("Default File mode:", (0o666 & ~0o027).toString(8).padStart(3, "0"));
console.log("Default Dir mode:", (0o777 & ~0o027).toString(8));`
  },
  commonMistakes: ['Kugwiritsa ntchito `chmod 777` kukonza permission errors pa server.'],
  commonMistakesEn: ['Blindly running `chmod -R 777` on production web roots instead of fixing ownership (`chown`) or group read bits.'],
  troubleshooting: [
    {
      symptom: 'df -h shows 40GB free yet kernel throws "No space left on device"',
      symptomEn: 'ENOSPC "No space left on device" while `df -h` shows free gigabytes',
      cause: 'Ma Inodes atha 100% chifukwa cha ma temp/session files mamiliyoni (`df -i`).',
      causeEn: 'Filesystem ran out of Inode slots (100% IUse%) due to millions of tiny temp or cache files.',
      fix: 'Yang’anani `df -i` ndikuchotsa old cache directories.',
      fixEn: 'Inspect `df -ih` and purge directories holding millions of tiny stale files.'
    }
  ],
  exercises: [
    {
      prompt: 'Dziwani symbolic mode ya `4755` ndi `0600` pogwiritsa ntchito `decodeOctal`.',
      promptEn: 'Decode `4755` and `0600` using `decodeOctal`.',
      solution: `console.log(decodeOctal("4755"), decodeOctal("600"));`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani `df -h` ikuwonetsabe 100% disk full mutachita `rm app.log`?',
      questionEn: 'Why can `df -h` still report 100% disk used right after running `rm app.log`?',
      options: ['RAM cache', 'Process ikadali ndi open File Descriptor ku inode yochotsedwayo (`lsof +L1`)', 'CSS bloat'],
      optionsEn: ['Browser cache', 'A running process still holds an open File Descriptor to the unlinked inode (`lsof +L1`)', 'CSS bloat'],
      correctIndex: 1,
      explanation: 'Disk blocks remain allocated until the final process closes its File Descriptor.',
      explanationEn: 'Linux reclaims blocks only after link count = 0 AND open file descriptor count = 0.'
    }
  ],
  assessment: {
    title: 'Production Disk Emergency',
    titleEn: 'Inode & Deleted-File Recovery Plan',
    prompt: 'Fotokozani commands zomwe mungagwiritse ntchito pamene web server ikulephera kulemba logs chifukwa cha full disk.',
    promptEn: 'Outline the safe commands to diagnose and reclaim space from deleted open files without corrupting logs.',
    passingCriteria: ['df -ih check', 'lsof +L1 discovery', 'truncate -s 0 instead of unsafe rm'],
    passingCriteriaEn: ['Check df -ih & df -h', 'Locate deleted open FDs via lsof +L1', 'Safely truncate or reload daemon']
  },
  furtherReading: ['Linux Man Pages: inode(7), chmod(1), umask(2)'],
  references: [{ label: 'Linux Kernel Filesystem & Inode Docs', url: 'https://docs.kernel.org/filesystems/', type: 'Technical Reference' }]
})

const L_SYSTEMD_PROFILING = createLesson({
  slug: 'linux-systemd-shell-and-profiling',
  title: 'systemd Services, Log Analysis (`journalctl`) & Log Pipeline Parsing',
  titleEn: 'systemd Services, Log Analysis (`journalctl`) & Log Pipeline Parsing',
  level: 'Professional',
  duration: '35 min',
  sandboxType: 'javascript',
  introduction:
    'Pamene mukuyendetsa Node, Python, kapena Go backend pa Ubuntu/RHEL server, `systemd` ndiye bwana yemwe amayambitsa service boot iliyonse, kuyisintha ikagwa (`Restart=on-failure`), ndikusunga logs zake mu `journalctl`.',
  introEn:
    'On modern Linux distributions, `systemd` supervises every production daemon: booting dependencies in parallel, restarting crashed APIs, capping RAM via cgroups, and aggregating structured logs in `journalctl`.',
  objectives: [
    'Kumvetsa zigawo za `.service` unit (`[Unit]`, `[Service]`, `[Install]`).',
    'Kusanthula error logs kuchokera ku `journalctl -u api --since "1 hour ago"`.',
    'Kusefa HTTP 5xx latency bottlenecks kuchokera ku structured server logs.'
  ],
  objectivesEn: [
    'Write clean `[Unit]`, `[Service]`, `[Install]` systemd unit files.',
    'Filter systemd journal logs efficiently with `-u`, `-p err`, `--since`, and `-f`.',
    'Parse access logs cleanly into actionable latency and 5xx error summaries.'
  ],
  prerequisites: ['Bash Scripting & Text Pipelines'],
  explanationSections: [
    {
      heading: 'Anatomi ya `systemd` Unit File (`/etc/systemd/system/api.service`)',
      headingEn: 'Inside a Production `systemd` Service Descriptor',
      body: 'Onetsetsani kuti service sinayende ngati `root` (`User=appuser`), ikhale ndi `Restart=on-failure` ndi `RestartSec=5`, komanso ikhale ndi `WantedBy=multi-user.target` kuti iyambike server ikayatsidwanso.',
      bodyEn:
        'Never run app servers as `root`. Bind a dedicated system account (`User=appuser`), specify `EnvironmentFile=`, set `Restart=on-failure`, and enable via `systemctl enable --now api.service`.'
    }
  ],
  terminology: [
    { term: 'systemd Unit', english: 'Service Configuration File', chichewa: 'File ya `.service` yomwe imayendetsa, kuyang’anira, ndi kubwezeretsa daemon pa Linux.' },
    { term: 'journalctl', english: 'Systemd Journal Query Tool', chichewa: 'Command yowerengera binary structured logs za kernel ndi ma services.' }
  ],
  syntaxNotes: 'systemctl daemon-reload && systemctl enable --now api.service | journalctl -u api -f -n 100',
  syntaxNotesEn: 'Always run `systemctl daemon-reload` after modifying any `.service` unit file on disk.',
  codeExample: `const logs = [
  "102.70.11.4 GET /api/pay 200 18ms",
  "102.70.11.4 POST /api/pay 502 4120ms",
  "102.70.11.4 GET /api/users 200 12ms",
  "102.70.11.4 POST /api/pay 502 5002ms"
];

const errors = logs
  .map(l => l.split(" "))
  .filter(p => Number(p[3]) >= 500)
  .map(p => ({ route: p[1] + " " + p[2], status: p[3], ms: p[4] }));

console.log("5xx Outage Summary:", errors);`,
  lineByLine: [
    { line: 'Number(p[3]) >= 500', meaning: 'Zofanana ndi `awk \'$4 >= 500\'` pakupeza server errors.', meaningEn: 'Filters 5xx upstream/server failures like `awk \'$4 >= 500\'`.' }
  ],
  expectedOutput: `5xx Outage Summary: [{"route":"POST /api/pay","status":"502","ms":"4120ms"},{"route":"POST /api/pay","status":"502","ms":"5002ms"}]`,
  practicalDemo: {
    scenarioTitle: 'Minimal Production `systemd` Service File',
    scenarioTitleEn: 'Clean `/etc/systemd/system/node-api.service` Unit',
    steps: ['Onani `systemd` configuration yotetezeka.'],
    stepsEn: ['Review essential `[Unit]`, `[Service]`, and `[Install]` directives.'],
    code: `console.log([
  "[Unit]",
  "Description=Malawi Payments API",
  "After=network-online.target postgresql.service",
  "",
  "[Service]",
  "User=apiuser",
  "WorkingDirectory=/srv/api",
  "EnvironmentFile=/etc/api/prod.env",
  "ExecStart=/usr/bin/node /srv/api/server.js",
  "Restart=on-failure",
  "RestartSec=5",
  "",
  "[Install]",
  "WantedBy=multi-user.target"
].join("\\n"));`
  },
  commonMistakes: ['Kusintha `.service` file ndikuyiwala kuchita `sudo systemctl daemon-reload` (systemd ikupitiriza kugwiritsa ntchito version yakale!).'],
  commonMistakesEn: ['Editing `/etc/systemd/system/app.service` and restarting without running `systemctl daemon-reload` first.'],
  troubleshooting: [
    {
      symptom: 'Script works in terminal, crashes immediately in systemd',
      symptomEn: 'Service runs interactively in terminal yet fails inside systemd',
      cause: 'systemd imayamba ndi clean minimal environment popanda `.bashrc` PATH kapena `.env` vars.',
      causeEn: 'systemd does not source `~/.bashrc`, custom `PATH` directories, or shell exports automatically.',
      fix: 'Gwiritsani ntchito full binary path (`/usr/local/bin/node`) ndi `EnvironmentFile=`.',
      fixEn: 'Use absolute paths inside `ExecStart=` and load secrets via `EnvironmentFile=`.'
    }
  ],
  exercises: [
    {
      prompt: 'Werengani kuchuluka kwa `200 OK` responses mu `logs`.',
      promptEn: 'Count how many requests succeeded with status `200`.',
      solution: `console.log("200 OK count:", logs.filter(l => l.includes(" 200 ")).length);`
    }
  ],
  quiz: [
    {
      question: 'Mutasintha file ya `/etc/systemd/system/api.service`, command yoyenera kuchita kaye musanachite `restart` ndi iti?',
      questionEn: 'Which command must run immediately after editing a `.service` unit before restarting it?',
      options: ['systemctl daemon-reload', 'chmod 777 api.service', 'reboot -f'],
      optionsEn: ['systemctl daemon-reload', 'chmod 777 api.service', 'reboot -f'],
      correctIndex: 0,
      explanation: '`systemctl daemon-reload` forces systemd to re-read unit configurations from disk.',
      explanationEn: 'Without `daemon-reload`, systemd ignores edits on disk and runs cached unit settings.'
    }
  ],
  assessment: {
    title: 'Daemon Reliability Spec',
    titleEn: 'systemd Recovery & Log Triage',
    prompt: 'Fotokozani zifukwa zomwe `After=network-online.target` ndi `Restart=on-failure` zimapangira service kukhala yokhazikika.',
    promptEn: 'Explain how boot ordering (`After=`) and `Restart=on-failure` keep production daemons resilient.',
    passingCriteria: ['Waits for network/DB readiness', 'Restarts on crash exits without reboot loop'],
    passingCriteriaEn: ['Orders startup after dependencies', 'Recovers cleanly with RestartSec backoff']
  },
  furtherReading: ['freedesktop.org: systemd.service(5)'],
  references: [{ label: 'systemd.service Docs', url: 'https://www.freedesktop.org/software/systemd/man/systemd.service.html', type: 'Technical Reference' }]
})

export const LINUX_MASTERY_PATCH = {
  en: {
    title: 'Operating Systems & Linux Engineering',
    chichewaTitle: 'Operating Systems & Linux Engineering: Kernel, Bash Scripting, systemd, Containers & Perf (7 Modules)',
    tagline: 'Become a Senior Linux & Systems Engineer: Kernel syscalls, Bash Shell Scripting, awk/sed/jq pipelines, systemd, cgroups v2, networking & perf.',
    description:
      'Complete 7-module Linux & OS Engineering curriculum: Kernel vs User Space & Virtual Memory/OOM, Filesystems/Inodes/POSIX ACLs, **Full Bash Shell Scripting & Automation** (`set -euo pipefail`, variables, quoting, `[[ ... ]]`, arrays, functions, `getopts`, `trap`), Advanced CLI Text Pipelines (`grep -E`, `sed`, `awk`, `xargs`, `jq`), Cron & `systemd` Sandboxing, Containers From Scratch (`Namespaces + cgroups v2 + OverlayFS`), `nftables` Networking & SSH Tunnels, and USE Performance Triage.',
    objectives: [
      'Understand Kernel Space vs User Space, Syscalls (fork, execve, epoll), Virtual Memory & OOM Killer.',
      'Engineer defensive, production-grade Bash shell scripts (`set -euo pipefail`, quoting, traps, arrays, getopts, awk/sed/jq).',
      'Harden Linux daemons via POSIX permissions/ACLs, sudoers, `systemd` sandboxing, SSH keys & `nftables`.',
      'Build/debug containers natively (Namespaces + cgroups v2) and triage outages via `ss`, `vmstat`, `iostat`, `strace` & `perf`.'
    ],
    prerequisites: ['Computer Architecture', 'OS Fundamentals'],
    capstoneTitle: 'Zero-Downtime Linux Web Stack, Automated Backup Script & Incident Triage',
    capstoneScenario:
      'Deploy a non-root hardened systemd service behind nftables, automate encrypted rotated backups with defensive Bash + flock, and diagnose deleted open files (`lsof +L1`) and 5xx latency spikes.',
    capstoneRequirements: [
      'Defensive Bash backup script with set -euo pipefail, trap cleanup, and flock',
      'Hardened systemd service with User=, MemoryMax=, ProtectSystem=strict',
      'USE triage root-cause commands for CPU, RAM, Disk I/O & Sockets'
    ]
  },
  expertPillars: [
    {
      pillarNy: '1. Kernel Internals, Memory, Inodes & POSIX Security',
      pillarEn: '1. Kernel Internals, Memory, Inodes & POSIX Security',
      topicsNy: [
        'Kernel vs User Space, System Calls (fork, execve, epoll) & Signals (SIGTERM vs SIGKILL)',
        'Virtual Memory, Page Tables, Copy-on-Write, Swap Thrashing & OOM Killer',
        'ext4/XFS Inodes (`lsof +L1`, `df -i`), Hard vs Symlinks, POSIX Modes, ACLs & `sudoers`'
      ],
      topicsEn: [
        'Kernel vs User Space, Syscalls (`fork`, `execve`, `epoll`), and Signals (`SIGTERM`/`SIGKILL`)',
        'Virtual Memory, MMU Page Tables, Copy-on-Write & Linux OOM Killer (`oom_score_adj`)',
        'VFS Inodes (`lsof +L1`, `df -i`), Hard vs Symlinks, POSIX ACLs (`setfacl`) & `sudo`'
      ]
    },
    {
      pillarNy: '2. Linux Shell Scripting (Bash Automation) & CLI Pipelines',
      pillarEn: '2. Linux Shell Scripting (Bash Automation) & CLI Pipelines',
      topicsNy: [
        'Defensive Bash: `set -euo pipefail`, `"$VAR"` Quoting, Parameter Expansion, `[[ ... ]]` & `case`',
        'Functions (`local`), Arrays (`declare -A`), `getopts`, `trap` Cleanup Handlers & `flock`',
        'Text Pipelines: `grep -E`, `sed`, `awk`, `find -print0 | xargs -0`, `jq`, & Redirection `2>&1`'
      ],
      topicsEn: [
        'Defensive Bash: `set -euo pipefail`, Quoting Rules, `${VAR:-default}`, `[[ ... ]]` & Exit Codes',
        'Loops (`while read -r`), Associative Arrays, Functions, `getopts` Flags & `trap` Handlers',
        'Stream Processing (`grep -E`, `sed`, `awk`, `xargs -0`, `jq`), Cron vs `.timer` & `2>&1`'
      ]
    },
    {
      pillarNy: '3. systemd, Containers, Networking & Kernel Perf Triage',
      pillarEn: '3. systemd, Containers, Networking & Kernel Perf Triage',
      topicsNy: [
        '`systemd` Sandboxing (`ProtectSystem=strict`, `MemoryMax=`) & `journalctl`',
        'Linux Containers From Scratch: Namespaces + `cgroups v2` + OverlayFS',
        'Networking (`ip`, `ss -tulpn`, `nftables`, SSH Tunnels) & USE Triage (`vmstat`, `iostat`, `strace`, `perf`)'
      ],
      topicsEn: [
        '`systemd` Unit Hardening (`ProtectSystem=strict`, `NoNewPrivileges`) & Timers',
        'Container Internals: PID/NET/MNT/USER Namespaces, `cgroups v2` Quotas & OverlayFS',
        'Networking (`ip`, `ss`, `dig`, `nftables`, SSH `-L`/`-R`) & Perf Triage (`vmstat`, `iostat`, `strace`, `perf`)'
      ]
    }
  ],
  extraModules: [
    {
      id: 'linux-mod-1-kernel',
      tier: 'Intermediate',
      title: 'Gawo 1: Kernel Space, System Calls, Processes & Virtual Memory',
      titleEn: 'Module 1: Kernel Architecture, Syscalls, Virtual Memory & OOM Killer',
      summary: 'Process lifecycle, syscalls (fork/execve/epoll), signals (SIGTERM vs SIGKILL), Copy-on-Write, swap thrashing & OOM.',
      summaryEn: 'Understand User vs Kernel mode, process creation, virtual memory paging, Copy-on-Write, and the Linux OOM killer.',
      lessons: [
        'processes-memory-permissions',
        createLesson({
          slug: 'linux-kernel-syscalls-memory-oom',
          title: 'Kernel vs User Space, Syscalls (`fork`, `epoll`), Signals & OOM Killer',
          titleEn: 'Kernel vs User Space, Syscalls (`fork`, `epoll`), Signals & OOM Killer',
          level: 'Intermediate',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Pamene app yanu ikuwerenga file kapena kutumiza HTTP response, imalankhula ndi **Linux Kernel** kudzera mwa System Calls (`open`, `read`, `write`, `epoll_wait`). Komanso ngati RAM itha pa server, Kernel OOM Killer imasankha ndi kupha process yokhala ndi `oom_score` yayikulu!',
          introEn:
            'User-space code cannot touch hardware or RAM directly—it transitions into Kernel Space via System Calls (`fork`, `execve`, `epoll`). Understanding process states (`R`/`S`/`D`/`Z`), signals (`SIGTERM` vs `SIGKILL`), Virtual Memory Page Tables, and OOM scoring lets you keep servers alive under pressure.',
          objectives: [
            'Kusiyanitsa Kernel Space vs User Space ndi kuwerenga `strace` syscalls.',
            'Kumvetsa Process States: `R` (Running), `S` (Sleeping), `D` (Uninterruptible Disk I/O), `Z` (Zombie).',
            'Kusiyanitsa graceful `SIGTERM` (15) ndi forced kernel `SIGKILL` (9) komanso mmene OOM Killer imasankhira victim.'
          ],
          objectivesEn: [
            'Explain User vs Kernel mode transitions (`fork`, `execve`, `clone`, `epoll`).',
            'Diagnose Process States (`D` stuck disk I/O vs `Z` un-reaped Zombie processes).',
            'Handle graceful shutdowns (`SIGTERM` 15 vs `SIGKILL` 9) and tune `oom_score_adj` on databases.'
          ],
          prerequisites: ['Processes, Memory & Permissions'],
          explanationSections: [
            {
              heading: 'Chifukwa Chiyani `kill -9` (`SIGKILL`) Ndi Chida Chomaliza',
              headingEn: 'Graceful `SIGTERM` (15) vs Uncatchable `SIGKILL` (9)',
              body: 'Mukatumiza `kill <PID>`, Linux imatumiza `SIGTERM` (15) yomwe imalola database kapena Node API kutseka connections ndi kusunga transactions bwino. Koma `kill -9` (`SIGKILL`) imaphedwa nthawi yomweyo ndi Kernel—siimaleka app isunge chilichonse!',
              bodyEn:
                '`SIGTERM` (15) lets an application catch the signal, drain in-flight HTTP requests, and flush database buffers cleanly. `SIGKILL` (9) cannot be caught or ignored; the kernel immediately tears down the process.'
            },
            {
              heading: 'Virtual Memory, Copy-on-Write & Linux OOM Killer',
              headingEn: 'Copy-on-Write (`fork`) & Preventing Database OOM Kills',
              body: 'Redis ikachita `BGSAVE` ndi `fork()`, Kernel siikopera 10GB ya RAM nthawi imodzi! Zimagawana pages zofanana (Copy-on-Write) mpaka imodzi isinthe page. Ngati RAM yonse ithe, OOM Killer imapha app yokhala ndi `oom_score` yayikulu. Databases monga PostgreSQL zimayenera kukhala ndi `oom_score_adj = -500` kuti zisaphedwe choyamba.',
              bodyEn:
                '`fork()` uses Copy-on-Write (CoW) so parent and child share read-only memory pages until mutated. Under severe RAM exhaustion, the kernel OOM Killer terminates processes with the highest `oom_score` unless protected via `oom_score_adj`.'
            }
          ],
          terminology: [
            { term: 'System Call', english: 'User-to-Kernel Gate', chichewa: 'Njira yovomerezeka yomwe pulogalamu imapempha Kernel ntchito (monga read, open, epoll).' },
            { term: 'Zombie Process (Z)', english: 'Unreaped Terminated Process', chichewa: 'Process yomwe yafa kale koma parent process sinawerenge exit status yake (`wait()`).' }
          ],
          syntaxNotes: 'kill -TERM <pid> (graceful) | kill -KILL <pid> (forced -9) | ps aux | grep Z',
          syntaxNotesEn: 'Protect critical DBs with `OOMScoreAdjust=-500` inside systemd; remember you cannot `kill -9` a `Z` (already dead) or `D` process!',
          codeExample: `// Simulating Kernel Process Table States & OOM Killer Victim Scoring
const procTable = [
  { pid: 402, name: "postgres", rssMb: 1800, oomScoreAdj: -500, state: "S" },
  { pid: 918, name: "node-worker", rssMb: 1950, oomScoreAdj: 0, state: "R" },
  { pid: 1044, name: "orphan-job", rssMb: 40, oomScoreAdj: 0, state: "Z" }
];

// Simplified OOM score: memory footprint adjusted by oom_score_adj
const scored = procTable
  .filter(p => p.state !== "Z") // Zombies use zero RAM!
  .map(p => ({ pid: p.pid, name: p.name, oomScore: Math.max(0, p.rssMb + p.oomScoreAdj) }))
  .sort((a, b) => b.oomScore - a.oomScore);

console.log("OOM Killer Target Priority (Highest Killed First):", scored);
console.log("Zombies need parent wait(), not kill -9!");`,
          lineByLine: [
            { line: 'p.rssMb + p.oomScoreAdj', meaning: 'Databases zokhala ndi negative `oomScoreAdj` zimatetezedwa ku OOM Killer.', meaningEn: 'Lower/negative `oom_score_adj` protects PostgreSQL while unadjusted runaway workers take the hit.' }
          ],
          expectedOutput: `OOM Killer Target Priority (Highest Killed First): [{"pid":918,"name":"node-worker","oomScore":1950},{"pid":402,"name":"postgres","oomScore":1300}]
Zombies need parent wait(), not kill -9!`,
          practicalDemo: {
            scenarioTitle: 'Checking Process Trees & Syscall Count Concepts',
            scenarioTitleEn: 'Graceful Shutdown Signal Flow (`SIGTERM` -> Cleanup)',
            steps: ['Lembani signal handler yomwe imalandira `SIGTERM`.', 'Tsekani connections musanatuluke ndi exit 0.'],
            stepsEn: ['Catch SIGTERM cleanly.', 'Drain tasks before exiting with code 0.'],
            code: `function simulateSignal(sig) {
  if (sig === "SIGTERM") return "Caught SIGTERM(15): Draining HTTP & DB pool -> clean exit(0)";
  if (sig === "SIGKILL") return "Kernel SIGKILL(9): Immediate halt — unsaved buffers lost!";
}
console.log(simulateSignal("SIGTERM"));
console.log(simulateSignal("SIGKILL"));`
          },
          commonMistakes: ['Kuyesa kupha Zombie process (`State Z`) pogwiritsa ntchito `kill -9 <zombie_pid>` — Zombie yafa kale! Muyenera kukonza kapena kubwezeretsa parent process yake (`PPID`).'],
          commonMistakesEn: ['Trying `kill -9` on a Zombie (`Z`) process—it is already terminated; fix or signal its parent (`PPID`) to reap it via `wait()`.'],
          troubleshooting: [
            {
              symptom: 'Server freezes with high Load Average (e.g., 28.0) yet CPU % is 5% idle',
              symptomEn: 'Load average spikes while CPU % stays low',
              cause: 'Processes zambiri zili mu `D` state (Uninterruptible Disk/NFS I/O Wait), zomwe Linux imawerengera mu Load Average!',
              causeEn: 'Linux Load Average counts both Runnable (`R`) and Uninterruptible I/O Wait (`D`) processes—pointing to a disk or NFS bottleneck.',
              fix: 'Yang’anani ndi `ps -eo stat,pid,comm | grep "^D"` ndi `iostat -xz 1`.',
              fixEn: 'Inspect `D`-state tasks via `ps` and measure disk latency with `iostat -xz 1`.'
            }
          ],
          exercises: [
            {
              prompt: 'Chifukwa chiyani `kill -9` siyitha kupha process yomwe ili mu `Z` (Zombie) kapena `D` (Uninterruptible I/O) state?',
              promptEn: 'Why does `kill -9` appear to ignore both `Z` (Zombie) and `D` (Uninterruptible Sleep) processes?',
              solution: `console.log("Z is already dead waiting on parent wait(); D refuses signal delivery inside kernel I/O until hardware responds.");`
            }
          ],
          quiz: [
            {
              question: 'Mkati mwa Linux `ps aux`, state ya `D` imasonyeza vuto lotani?',
              questionEn: 'In Linux `ps aux`, what does a process stuck in state `D` indicate?',
              options: ['Uninterruptible Disk/NFS I/O sleep (hardware kapena storage latency bottleneck)', 'DNS error', 'Process yayamba bwino'],
              optionsEn: ['Uninterruptible sleep waiting on disk or NFS I/O completion', 'DNS timeout', 'Normal idle'],
              correctIndex: 0,
              explanation: '`D` processes are blocked inside kernel storage/NFS calls and contribute to system load average.',
              explanationEn: 'Unlike `S` (interruptible sleep), `D` processes are awaiting uninterruptible I/O (often dying disks or hung NFS mounts).'
            }
          ],
          assessment: {
            title: 'Graceful Zero-Downtime Shutdown',
            titleEn: 'Signal Handling & OOM Protection Plan',
            prompt: 'Fotokozani momwe Kubernetes / systemd zimayendetsa `SIGTERM` -> grace period -> `SIGKILL` pamene zikupanga deploy yatsopano.',
            promptEn: 'Trace how systemd/Kubernetes performs a graceful `SIGTERM` -> drain -> `SIGKILL` shutdown during deploys.',
            passingCriteria: ['Handles SIGTERM cleanly', 'Drains active sockets', 'Sets TimeoutStopSec gracefully'],
            passingCriteriaEn: ['Traps SIGTERM', 'Stops accepting new connections & flushes buffers', 'Avoids hitting forced SIGKILL timeout']
          },
          furtherReading: ['Linux Programmer’s Manual: signal(7), proc(5)'],
          references: [{ label: 'Linux Kernel Docs: Memory & OOM', url: 'https://docs.kernel.org/admin-guide/mm/', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'linux-mod-2-filesystems-security',
      tier: 'Intermediate',
      title: 'Gawo 2: Filesystems, Inodes, POSIX Permissions, ACLs & `sudo`',
      titleEn: 'Module 2: Linux Filesystems, Inodes, POSIX Permissions, ACLs & `sudo` Hardening',
      summary: 'ext4/XFS Inodes, lsof +L1, umask, Hard vs Symbolic Links, Fine-Grained ACLs (setfacl), Capabilities & sudoers.',
      summaryEn: 'Master POSIX storage permissions, Inode accounting, Links, ACLs (`setfacl`), Capabilities, and `visudo` least privilege.',
      lessons: [
        L_LINUX_INODES_PERMS,
        createLesson({
          slug: 'linux-filesystem-acls-links-sudo',
          title: 'Hard vs Symbolic Links, Fine-Grained ACLs (`setfacl`) & `sudoers` Hardening',
          titleEn: 'Hard vs Symbolic Links, Fine-Grained ACLs (`setfacl`) & `sudoers` Hardening',
          level: 'Intermediate',
          duration: '30 min',
          sandboxType: 'javascript',
          introduction:
            'Pamene POSIX `owner/group/other` siikwanira (monga mukufuna deploy bot ikhale ndi read access ku `/srv/app` popanda kuwononga group ownership), Linux **ACLs (`setfacl`)** ndi **Capabilities (`setcap`)** zimakupatsani control yeniyeni popanda kupereka `root` access.',
          introEn:
            'Beyond standard `u/g/o` bits, Linux offers Hard vs Symbolic Links for atomic deployments, POSIX ACLs (`setfacl`/`getfacl`) for per-user directory grants, `visudo` least-privilege rules, and Linux Capabilities (binding port 80/443 without running as `root`).',
          objectives: [
            'Kusiyanitsa Hard Link (`ln src dst`) ndi Symbolic Link (`ln -s target link`) ndi kugwiritsa ntchito atomic symlink swaps.',
            'Kupereka chilolezo cha munthu mmodzi pogwiritsa ntchito `setfacl -m u:deploy:rx /srv/app`.',
            'Kukonza `/etc/sudoers.d/deploy` pogwiritsa ntchito `visudo` ndi `CAP_NET_BIND_SERVICE`.'
          ],
          objectivesEn: [
            'Contrast Inode-sharing Hard Links vs pointer Symbolic Links (`ln -sfn`) for zero-downtime releases.',
            'Grant targeted user/group permissions cleanly with `setfacl` and `getfacl`.',
            'Author safe `visudo` drop-in rules and grant port-80/443 binding via Linux Capabilities.'
          ],
          prerequisites: ['Inodes & POSIX Permissions'],
          explanationSections: [
            {
              heading: 'Atomic Zero-Downtime Deployments pogwiritsa ntchito Symlink `ln -sfn`',
              headingEn: 'Hard Links vs Symbolic Links & Atomic Symlink Releases',
              body: '**Hard Link** imalozera ku Inode yomweyo (ikupitiliza kugwira ntchito ngakhale dzina loyambirira lichotsedwe, koma singadutse filesystems ziwiri). **Symbolic Link (`ln -s`)** imasunga path text yokha. Ma deploy systems amamanga `/srv/releases/v2` kenako nkusintha `/srv/current` ndi command imodzi ya atomic: `ln -sfn /srv/releases/v2 /srv/current`!',
              bodyEn:
                'Hard links share the exact same Inode number on one filesystem; data survives until every hard link disappears. Symlinks store a target path string, can span partitions/directories, and power instant atomic release swaps via `ln -sfn`.'
            }
          ],
          terminology: [
            { term: 'Hard Link', english: 'Shared Inode Entry', chichewa: 'Dzina lachiwiri lomwe limalozera ku Inode yomweyo pa disk (sichigwira pa directories kapena partitions zosiyana).' },
            { term: 'Linux Capabilities', english: 'Fine-Grained Kernel Privileges', chichewa: 'Kugawa mphamvu za root (monga `cap_net_bind_service` pa port 443) popanda kupatsa root yonse.' }
          ],
          syntaxNotes: 'ln -sfn /srv/v2 /srv/current | setfacl -m u:nginx:rx /srv/static | visudo -f /etc/sudoers.d/api',
          syntaxNotesEn: 'Always edit sudoers files via `visudo` (syntax-checked before save) inside `/etc/sudoers.d/`.',
          codeExample: `// Simulating Inode Hard Links vs Symlink Pointer Resolution
const diskInodes = {
  1042: { content: "server_v1_binary", hardLinks: 2 } // "/bin/a" & "/bin/b" share inode 1042!
};
const directoryEntries = {
  "/srv/releases/v1/app": { type: "file", inode: 1042 },
  "/srv/releases/v1/app_hardlink": { type: "file", inode: 1042 },
  "/srv/current": { type: "symlink", target: "/srv/releases/v1" }
};

// Atomic symlink swap to v2
directoryEntries["/srv/current"].target = "/srv/releases/v2";

// Delete one hard link -> inode data remains intact because hardLinks drops from 2 -> 1!
delete directoryEntries["/srv/releases/v1/app"];
diskInodes[1042].hardLinks--;

console.log("Current symlink points to:", directoryEntries["/srv/current"].target);
console.log("Inode 1042 surviving links:", diskInodes[1042].hardLinks);`,
          lineByLine: [
            { line: 'diskInodes[1042].hardLinks--', meaning: 'Kufufuta hard link imodzi sikuchotsa data mpaka reference count ifike 0.', meaningEn: 'Data on disk persists until the final hard link is removed.' }
          ],
          expectedOutput: `Current symlink points to: /srv/releases/v2
Inode 1042 surviving links: 1`,
          practicalDemo: {
            scenarioTitle: 'Binding Port 443 Without Root Using Capabilities',
            scenarioTitleEn: 'Non-Root Privileged Ports via `setcap`',
            steps: ['Patsani binary `cap_net_bind_service`.', 'Yendetsani server ngati regular user `nodeapp`.'],
            stepsEn: ['Grant `cap_net_bind_service=+ep` once.', 'Drop root entirely at runtime.'],
            code: `console.log("sudo setcap 'cap_net_bind_service=+ep' /usr/bin/node");
console.log("Result: Node API binds port 443 cleanly as unprivileged user!");`
          },
          commonMistakes: ['Kusintha `/etc/sudoers` ndi `nano` mwachindunji m’malo mwa `visudo` (syntax error imakutsekirani kunja kwa `sudo`!).'],
          commonMistakesEn: ['Editing `/etc/sudoers` directly with `nano`/`vim` instead of `visudo`; a single syntax typo locks every admin out of `sudo`.'],
          troubleshooting: [
            {
              symptom: 'Dangling / Broken Symbolic Link (red flashing path in ls)',
              symptomEn: 'ENOENT on symlink target',
              cause: 'Target file ya symlink yasunthidwa kapena kufufutidwa.',
              causeEn: 'The symlink’s stored path string points to a moved or deleted target.',
              fix: 'Onani `readlink -f <link>` ndikukonza target ndi `ln -sfn`.',
              fixEn: 'Inspect via `ls -la` / `readlink -f` and repoint with `ln -sfn <new_target> <link>`.'
            }
          ],
          exercises: [
            {
              prompt: 'Command iti yomwe imaonetsa POSIX ACLs zomwe zili pa `/srv/app` (kudziwa `+` pambuyo pa `rwxr-x---`)?',
              promptEn: 'Which command displays detailed POSIX ACL entries on `/srv/app`?',
              solution: `console.log("Run: getfacl /srv/app (set via: setfacl -m u:deploy:rx /srv/app)");`
            }
          ],
          quiz: [
            {
              question: 'Chifukwa chiyani tikuyenera kugwiritsa ntchito `visudo` posintha sudo rules?',
              questionEn: 'Why must administrators edit sudo permissions exclusively through `visudo`?',
              options: ['Imafulumizitsa Wi-Fi', 'Imayang’ana syntax errors musanasunge file kuti sudo isasweke pa server', 'Imapanga backup ya SQL'],
              optionsEn: ['Boosts network speed', 'It validates syntax before saving so typos cannot lock admins out of sudo', 'Backs up SQL'],
              correctIndex: 1,
              explanation: '`visudo` locks the file and syntax-checks rules before overwriting.',
              explanationEn: '`visudo` prevents malformed sudoers entries from breaking administrative access.'
            }
          ],
          assessment: {
            title: 'Zero-Root Web Host Hardening',
            titleEn: 'Least-Privilege Host Architecture',
            prompt: 'Fotokozani momwe Symlink swaps, `setfacl`, ndi `cap_net_bind_service` zimagwirira ntchito limodzi.',
            promptEn: 'Explain how atomic symlinks, `setfacl`, and `cap_net_bind_service` eliminate root runtime exposure.',
            passingCriteria: ['Atomic ln -sfn swaps', 'Targeted ACLs instead of 777', 'Capabilities replace root port binding'],
            passingCriteriaEn: ['Symlink atomic swap', 'Granular ACL access', 'Capability-scoped non-root service']
          },
          furtherReading: ['Linux Capabilities(7) & acl(5) Man Pages'],
          references: [{ label: 'Linux Man Pages: capabilities(7)', url: 'https://man7.org/linux/man-pages/man7/capabilities.7.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'linux-mod-3-bash-scripting',
      tier: 'Intermediate',
      title: 'Gawo 3: Linux Shell Scripting Mastery (Bash Automation)',
      titleEn: 'Module 3: Linux Shell Scripting Mastery (Bash Engineering & Traps)',
      summary: 'Shebangs, set -euo pipefail, quoting "$VAR", parameter expansion, [[ ... ]], loops, functions, arrays, getopts & traps.',
      summaryEn: 'Write defensive production Bash automation scripts: strict mode, safe quoting, parameter expansion, loops, arrays, getopts & trap handlers.',
      lessons: [
        createLesson({
          slug: 'linux-bash-scripting-foundations',
          title: 'Bash Scripting 1: Shebang, `set -euo pipefail`, Quoting, Conditionals & Exit Codes',
          titleEn: 'Bash Scripting 1: Shebang, `set -euo pipefail`, Quoting, Conditionals & Exit Codes',
          level: 'Intermediate',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Linux Shell Scripting (Bash) ndiye mlingo wofunikira kwambiri wa DevOps ndi SysAdmins. Koma Bash script yolembedwa mosasamala imatha kuchotsa files zolakwika ngati `$DIR` ili yopanda kanthu (`rm -rf $DIR/*` -> `rm -rf /*`!). Phunzirani Defensive Bash kuyambira tsiku loyamba!',
          introEn:
            'Bash scripting automates everything from server provisioning to CI/CD pipelines. Yet naive scripts silently swallow pipe errors or destroy directories when variables hold spaces or empty strings. Learn Defensive Bash: `set -euo pipefail`, strict `"$VAR"` double-quoting, Parameter Expansion, and `[[ ... ]]` tests.',
          objectives: [
            'Kuyamba script iliyonse ndi `#!/usr/bin/env bash` ndi `set -euo pipefail`.',
            'Kudziwa kusiyana kwa Single Quotes (`\'$X\'` literal) vs Double Quotes (`"$X"` expanded) vs Unquoted.',
            'Kugwiritsa ntchito `[[ ... ]]` conditionals, `case` statements, Exit Codes (`0` = success, `1–255` = error), ndi Parameter Expansion (`${VAR:-default}`).'
          ],
          objectivesEn: [
            'Always open production scripts with `#!/usr/bin/env bash` and `set -euo pipefail`.',
            'Apply strict quoting rules (`"$VAR"`) to avoid word-splitting and globbing disasters.',
            'Write clean `[[ ... ]]` file/string/numeric checks, `case` branches, and `${VAR:-default}` expansions.'
          ],
          prerequisites: ['Basic Linux CLI Commands'],
          explanationSections: [
            {
              heading: 'Chifukwa Chiyani `set -euo pipefail` Imakupulumutsani',
              headingEn: 'The Unofficial Bash Strict Mode Explained (`-e`, `-u`, `-o pipefail`)',
              body: '`-e` imayimitsa script nthawi yomweyo ngati command iliyonse ibwezera non-zero exit code. `-u` imakana kugwiritsa ntchito undefined variable (kupulumutsa ku `rm -rf $EMPTY/*`!). `-o pipefail` imatsimikizira kuti pipeline (`pg_dump | gzip`) ikalephera gawo loyamba, script yonse idziwe kuti yalephera.',
              bodyEn:
                '`-e` aborts immediately on failed commands; `-u` turns unset variable typos into instant errors; `-o pipefail` exposes failures hidden upstream inside pipes (`cmd1 | cmd2`) instead of reporting only `cmd2`’s exit code.'
            },
            {
              heading: '`[[ ... ]]` vs `[ ... ]` & Parameter Expansion Shortcuts',
              headingEn: 'Modern `[[ ... ]]` Tests & Parameter Expansion Without External Subshells',
              body: 'Gwiritsani ntchito `[[ -f "$file" && "$env" == "prod" ]]` m’malo mwa single `[ ... ]` — `[[ ... ]]` ndi Bash builtin yotetezeka pamawu okhala ndi spaces! Komanso `${file%.log}.bak` imachotsa suffix ya `.log` mwachangu mkati mwa Bash popanda kuyimbira `sed` kapena `basename`.',
              bodyEn:
                'Double-bracket `[[ ... ]]` prevents word-splitting bugs, supports `&&`/`||` and regex `=~`, while parameter expansions like `${VAR:-fallback}`, `${path##*/}` (basename), and `${file%.ext}` strip paths and extensions in pure Bash.'
            }
          ],
          terminology: [
            { term: 'Exit Code ($?)', english: 'Process Return Status', chichewa: 'Nambala yomwe command imabweza ikamaliza: `0` = Yapambana, `1–255` = Vuto.' },
            { term: 'Word Splitting', english: 'Unquoted Space Expansion Trap', chichewa: 'Pamene `$FILE` yopanda quotes (monga `My Report.pdf`) igawanika kukhala ma arguments awiri.' }
          ],
          syntaxNotes: '#!/usr/bin/env bash | set -euo pipefail | [[ -d "$DIR" ]] | PORT="${PORT:-3000}"',
          syntaxNotesEn: 'Always run `shellcheck myscript.sh` before deploying any Bash script to catch quoting & strictness traps.',
          codeExample: `// Interactive Simulator: Defensive Bash Strict Mode, Quoting & Parameter Expansion
function bashSimulator(envVars) {
  const logs = [];
  // PORT="\${PORT:-8080}" parameter expansion
  const port = envVars.PORT && envVars.PORT.length > 0 ? envVars.PORT : "8080";
  logs.push("Resolved PORT=\${PORT:-8080} -> " + port);

  // "\${LOG_FILE%.log}.tar.gz" suffix stripping
  const logFile = "/var/log/malawi-api.log";
  const baseName = logFile.split("/").pop(); // \${logFile##*/}
  const archived = logFile.replace(/\\.log$/, "") + ".tar.gz"; // \${logFile%.log}.tar.gz
  logs.push("Basename ##*/ -> " + baseName);
  logs.push("Renamed %.log -> " + archived);

  // Simulating set -u trap when BACKUP_DIR is unset
  if (!("BACKUP_DIR" in envVars)) {
    logs.push("STRICT MODE (-u): unbound variable BACKUP_DIR -> Aborted safely (exit 1)!");
    return { exitCode: 1, logs };
  }
  return { exitCode: 0, logs };
}

console.log(bashSimulator({ PORT: "" }));`,
          lineByLine: [
            { line: 'if (!("BACKUP_DIR" in envVars))', meaning: 'Ikufanana ndi `set -u` imene imayimitsa script variable ikakhala unset.', meaningEn: 'Simulates `set -u` (`nounset`) preventing silent empty-string paths.' }
          ],
          expectedOutput: `{"exitCode":1,"logs":["Resolved PORT=\${PORT:-8080} -> 8080","Basename ##*/ -> malawi-api.log","Renamed %.log -> /var/log/malawi-api.tar.gz","STRICT MODE (-u): unbound variable BACKUP_DIR -> Aborted safely (exit 1)!"]}`,
          practicalDemo: {
            scenarioTitle: 'Authentic Defensive Bash Header & `case` Subcommand Router',
            scenarioTitleEn: 'Production Bash Script Header + `case` Router',
            steps: ['Onani code yeniyeni ya `.sh` script yokhala ndi `set -euo pipefail` ndi `case`.'],
            stepsEn: ['Inspect an idiomatic `.sh` CLI wrapper script.'],
            code: `const bashScript = [
  "#!/usr/bin/env bash",
  "set -euo pipefail",
  "ACTION=\\"\${1:-status}\\"",
  "case \\"$ACTION\\" in",
  "  start)  echo \\"Starting API...\\" ;;",
  "  stop)   echo \\"Stopping API...\\" ;;",
  "  status) echo \\"Checking health...\\" ;;",
  "  *)      echo \\"Usage: $0 {start|stop|status}\\" >&2; exit 2 ;;",
  "esac"
].join("\\n");
console.log(bashScript);`
          },
          commonMistakes: ['Kuyika spaces mozungulira `=` poyika variable (`PORT = 3000` — Bash imayesa command `PORT`!). Muyenera `PORT=3000`.'],
          commonMistakesEn: ['Adding spaces around `=` in variable assignments (`PORT = 3000` fails because Bash thinks `PORT` is a command name); write `PORT=3000`.'],
          troubleshooting: [
            {
              symptom: '/usr/bin/env: "bash\\r": No such file or directory',
              symptomEn: 'CRLF Windows line endings break script execution on Linux',
              cause: 'Script inalembedwa pa Windows ndi CRLF (`\\r\\n`) line endings.',
              causeEn: 'File saved with Windows CRLF line endings confuses Linux kernel shebang parsing.',
              fix: 'Thamangitsani `dos2unix script.sh` kapena `sed -i \'s/\\r$//\' script.sh`.',
              fixEn: 'Convert line endings to LF (`dos2unix script.sh`) and configure Git/VS Code LF.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani statement ya Bash yomwe imapatsa `ENV` mtengo wa `"staging"` ngati ilibe.',
              promptEn: 'Write the Bash parameter expansion assigning `"staging"` when `ENV` is unset or empty.',
              solution: `console.log('ENV="\${ENV:-staging}"');`
            }
          ],
          quiz: [
            {
              question: 'Pansi pa Bash strict mode (`set -euo pipefail`), ngati `grep "ERR" app.log` siyipeza kalikonse (exit code 1), chimachitika ndi chiyani?',
              questionEn: 'With `set -e`, what happens when `grep "ERR" app.log` finds zero matches (returning exit code 1)?',
              options: ['Script imayima nthawi yomweyo ngati simunalembe `|| true`', 'Imangopitirira nthawi zonse', 'Imapanga file yatsopano'],
              optionsEn: ['The script immediately exits unless handled with `|| true` or an `if` check', 'Silently continues', 'Creates a new file'],
              correctIndex: 0,
              explanation: '`grep` returns 1 on zero matches; wrap expected non-zero probes inside `if grep -q ...` or append `|| true`.',
              explanationEn: '`set -e` ignores non-zero returns only inside `if`/`while` conditions or `||` fallback chains.'
            }
          ],
          assessment: {
            title: 'ShellCheck Clean Script',
            titleEn: 'Defensive Bash Script Design',
            prompt: 'Fotokozani zifukwa zomwe `#!/usr/bin/env bash`, `set -euo pipefail`, ndi `"$VAR"` quotes zimatetezera production server.',
            promptEn: 'Explain how shebangs, strict mode, and double-quoting prevent production script failures.',
            passingCriteria: ['Portable bash lookup', 'Stops on errors/unset vars/broken pipes', 'Prevents space word-splitting'],
            passingCriteriaEn: ['Portable env shebang', 'Strict -euo pipefail enforcement', 'Double-quoted variable expansions']
          },
          furtherReading: ['GNU Bash Manual & ShellCheck Wiki'],
          references: [{ label: 'GNU Bash Reference Manual', url: 'https://www.gnu.org/software/bash/manual/', type: 'Technical Reference (GFDL)' }]
        }),
        createLesson({
          slug: 'linux-bash-loops-functions-arrays-traps',
          title: 'Bash Scripting 2: Safe Loops, Functions (`local`), Arrays, `getopts` & `trap` Handlers',
          titleEn: 'Bash Scripting 2: Safe Loops, Functions (`local`), Arrays, `getopts` & `trap` Handlers',
          level: 'Advanced',
          duration: '36 min',
          sandboxType: 'javascript',
          introduction:
            'Bash scripts zamakampani sizimangoyendetsa commands mwadongosolo; zimagwiritsa ntchito `functions` okhala ndi `local` variables, `while IFS= read -r` posunga filenames zokhala ndi spaces, associative arrays (`declare -A`), `getopts` CLI flags (`-e prod -v`), ndi `trap cleanup EXIT` yotsimikizira kuti temp files zimachotsedwa ngakhale script igwe!',
          introEn:
            'Production shell automation requires clean modularity: scoped `local` variables inside functions, whitespace-safe `while IFS= read -r` loops, Associative Arrays (`declare -A`), `getopts` CLI argument parsing, and `trap cleanup EXIT ERR INT` so temp files and locks never leak.',
          objectives: [
            'Kuwerenga lines kapena files mosataya spaces pogwiritsa ntchito `while IFS= read -r line`.',
            'Kupanga functions zokhala ndi `local` variables ndi Indexed/Associative arrays (`declare -A`).',
            'Kugwiritsa ntchito `getopts` pa `-h/-e/-d` flags ndi `trap cleanup EXIT` yochotsa `mktemp -d`.'
          ],
          objectivesEn: [
            'Iterate files and streams safely using arrays and `while IFS= read -r` (never `for f in $(cat ...)`!).',
            'Scope function variables cleanly with `local` and manage Hash Maps with `declare -A`.',
            'Parse CLI options cleanly with `getopts` and register guaranteed cleanup hooks via `trap ... EXIT`.'
          ],
          prerequisites: ['Bash Scripting Foundations'],
          explanationSections: [
            {
              heading: 'Chifukwa Chake `for line in $(cat file)` Ndi Choletsedwa + `trap` Cleanup',
              headingEn: 'Never Iterate `$(cat file)` & Guarantee Teardown via `trap`',
              body: '`for x in $(cat file)` imagawa mawu pa space iliyonse ndipo imathandiza glob injection! Nthawi zonse werengani lines ndi `while IFS= read -r line; do ... done < "$file"`. Ndipo mukapanga temp directory `TMP=$(mktemp -d)`, nthawi yomweyo ikani `trap \'rm -rf "$TMP"\' EXIT` kuti ichoke kaya script ipambane kapena ilephere!',
              bodyEn:
                '`for x in $(cat file)` breaks on every space and expands wildcards (`*`). Always stream lines with `while IFS= read -r line`. Pair `mktemp -d` immediately with `trap cleanup EXIT` so crashes never orphan temporary secrets or lockfiles.'
            }
          ],
          terminology: [
            { term: 'trap cleanup EXIT', english: 'Guaranteed Exit Signal Handler', chichewa: 'Lamulo la Bash lomwe limayendetsa cleanup function script ikamatha kapena ikasweka.' },
            { term: 'declare -A', english: 'Bash Associative Array (Map)', chichewa: 'Dictionary ya key -> value mkati mwa Bash 4+.' }
          ],
          syntaxNotes: 'cleanup() { rm -rf "$TMP_DIR"; }; trap cleanup EXIT | while getopts ":e:v" opt; do ... done',
          syntaxNotesEn: 'Use `"${arr[@]}"` (quoted at-expansion) to preserve array elements containing spaces intact.',
          codeExample: `// Interactive Simulation: Bash getopts CLI Parser + trap EXIT Cleanup
function runDeployBashSim(argv) {
  let env = "staging";
  let verbose = false;
  const tempDir = "/tmp/deploy.Xk92a";
  const logs = ["Created temp workspace via mktemp -d: " + tempDir];

  try {
    // Simulating while getopts ":e:v" opt
    for (let i = 0; i < argv.length; i++) {
      if (argv[i] === "-e") {
        env = argv[++i];
        if (!env) throw new Error("Option -e requires environment argument (exit 2)");
      } else if (argv[i] === "-v") {
        verbose = true;
      } else {
        throw new Error("Invalid flag: " + argv[i]);
      }
    }
    if (env === "bad") throw new Error("Simulated build failure mid-deploy!");
    logs.push("Deployed safely to env=" + env + " verbose=" + verbose);
    return { code: 0, logs };
  } catch (err) {
    logs.push("ERROR: " + err.message);
    return { code: 1, logs };
  } finally {
    // Mirrors: trap 'rm -rf "$TMP_DIR"' EXIT
    logs.push("TRAP EXIT EXECUTED -> rm -rf " + tempDir + " (Zero leaks!)");
  }
}

console.log("Clean deploy:", runDeployBashSim(["-e", "prod", "-v"]));
console.log("Failed deploy still runs trap:", runDeployBashSim(["-e", "bad"]));`,
          lineByLine: [
            { line: 'finally { logs.push("TRAP EXIT..."); }', meaning: 'Ikufanana ndi `trap cleanup EXIT` imene imayeretsa zinthu nthawi zonse.', meaningEn: 'Mirrors `trap cleanup EXIT` running unconditionally whether exit code is 0 or non-zero.' }
          ],
          expectedOutput: `Clean deploy: {"code":0,"logs":[...,"TRAP EXIT EXECUTED -> rm -rf /tmp/deploy.Xk92a (Zero leaks!)"]}
Failed deploy still runs trap: {"code":1,"logs":[...,"TRAP EXIT EXECUTED -> rm -rf /tmp/deploy.Xk92a (Zero leaks!)"]}`,
          practicalDemo: {
            scenarioTitle: 'Authentic Multi-File Safe Loop & Function',
            scenarioTitleEn: 'Safe File Loop + Scoped `local` Helper Function',
            steps: ['Onani `local`, `declare -A`, ndi `while IFS= read -r -d ""` pa files zokhala ndi spaces.'],
            stepsEn: ['Review clean Bash loop and array patterns.'],
            code: `const bashAdvanced = [
  "#!/usr/bin/env bash",
  "set -euo pipefail",
  "TMP_DIR=\\"$(mktemp -d)\\"",
  "trap 'rm -rf \\"$TMP_DIR\\"' EXIT",
  "",
  "declare -A PORTS=([web]=80 [api]=3000 [db]=5432)",
  "log_service() {",
  "  local name=\\"$1\\"",
  "  echo \\"Service $name listens on \${PORTS[$name]}\\"",
  "}",
  "for svc in \\"\${!PORTS[@]}\\"; do log_service \\"$svc\\"; done"
].join("\\n");
console.log(bashAdvanced);`
          },
          commonMistakes: ['Kuyiwala `local` pa variables mkati mwa Bash functions — zomwe zimasintha global variables za script yonse!'],
          commonMistakesEn: ['Omitting `local` inside Bash functions (all variables default to global scope in Bash!) or failing to quote `"${arr[@]}"`.'],
          troubleshooting: [
            {
              symptom: 'File names with spaces split into broken paths in loop',
              symptomEn: 'for f in $(find ...) splits "Monthly Report.pdf" into two broken tokens',
              cause: '`$(find ...)` imapanga unquoted word splitting pa spaces.',
              causeEn: 'Command substitution outside quotes triggers Bash IFS word splitting on whitespace.',
              fix: 'Gwiritsani ntchito `find . -print0 | while IFS= read -r -d "" file; do ...; done`.',
              fixEn: 'Use null-delimited streams: `find . -print0 | while IFS= read -r -d \'\' file; do ... done`.'
            }
          ],
          exercises: [
            {
              prompt: 'Chifukwa chiyani `"${files[@]}"` ili yosiyana ndi `${files[*]}` ikakhala ndi filename `"My Report.pdf"`?',
              promptEn: 'What breaks if you loop over `${files[*]}` instead of `"${files[@]}"` when an element contains spaces?',
              solution: `console.log("Only '\\"\${files[@]}\\"' preserves each element intact as one token across spaces!");`
            }
          ],
          quiz: [
            {
              question: 'Mkati mwa Bash function, variable yokhala ndi dzina lanji yomwe siyikhudza outer script variables?',
              questionEn: 'Which keyword restricts a variable’s scope strictly to its enclosing Bash function?',
              options: ['const', 'local', 'private'],
              optionsEn: ['const', 'local', 'private'],
              correctIndex: 1,
              explanation: 'Without `local var="x"`, variables assigned inside Bash functions leak into global scope.',
              explanationEn: 'Always declare helper variables as `local` inside Bash functions.'
            }
          ],
          assessment: {
            title: 'Production CLI Script Review',
            titleEn: 'Trap, getopts & Safe Loop Audit',
            prompt: 'Fotokozani kapangidwe ka backup script yokhala ndi `-d <dir>` flag via `getopts` ndi `trap` cleanup.',
            promptEn: 'Outline a backup script parsing `-d <target>` via `getopts` and safely cleaning `mktemp` via `trap`.',
            passingCriteria: ['getopts parsing', 'local variables', 'trap cleanup EXIT'],
            passingCriteriaEn: ['Clean getopts flag loop', 'Function-scoped local vars', 'Guaranteed EXIT trap cleanup']
          },
          furtherReading: ['Greg’s Wiki (Wooledge): BashGuide & BashPitfalls'],
          references: [{ label: 'Wooledge Bash Pitfalls Guide', url: 'https://mywiki.wooledge.org/BashPitfalls', type: 'Community Technical Reference' }]
        })
      ]
    },
    {
      id: 'linux-mod-4-pipelines-cron',
      tier: 'Advanced',
      title: 'Gawo 4: CLI Text Pipelines (grep, sed, awk, jq) & Cron Automation',
      titleEn: 'Module 4: Advanced Text Pipelines (`grep`, `sed`, `awk`, `xargs`, `jq`) & Cron/Timers',
      summary: 'POSIX/Extended Regex, sed stream substitution, awk column reporting, jq JSON parsing, 2>&1 redirection & flock Cron backups.',
      summaryEn: 'Process gigabyte logs in seconds with `grep -E`, `sed`, `awk`, `find/xargs`, `jq`, and schedule race-free `flock` backups.',
      lessons: [
        createLesson({
          slug: 'linux-cli-pipelines-grep-sed-awk-jq',
          title: 'Text Processing Pipelines: `grep -E`, `sed`, `awk`, `find/xargs`, `jq` & Redirection',
          titleEn: 'Text Processing Pipelines: `grep -E`, `sed`, `awk`, `find/xargs`, `jq` & Redirection',
          level: 'Advanced',
          duration: '35 min',
          sandboxType: 'javascript',
          introduction:
            'Pamene server ili ndi 5GB log file, simutsegula VS Code! M’malo mwake mumamanga Unix pipelines: `grep -E` yosefa patterns, `sed` yosintha mawu, `awk` yowerengera columns & sums, `find -print0 | xargs -0` yogwira ntchito mwakachetechete pa ma files 10,000, ndi `jq` yowerenga JSON APIs.',
          introEn:
            'Unix pipes unlock 5GB server log triage in seconds: filter patterns with `grep -E`, rewrite streams via `sed`, aggregate tabular metrics cleanly with `awk`, process JSON natively with `jq`, parallelize safely with `xargs`, and wire `stdout`/`stderr` (`2>&1`) plus Process Substitution `<(...)`.',
          objectives: [
            'Kumvetsa File Descriptors: `0` (stdin), `1` (stdout), `2` (stderr) ndi `> out.log 2>&1`.',
            'Kugwiritsa ntchito `awk` BEGIN/END blocks pakuwerengera columns ndi totals.',
            'Kusefa ndi kusintha JSON responses pogwiritsa ntchito `jq` ndi kugwiritsa ntchito `sed -i` / `xargs -0`.'
          ],
          objectivesEn: [
            'Redirect streams cleanly (`cmd >out.log 2>&1`, pipes `|`, tee, and process substitution `diff <(cmd1) <(cmd2)`).',
            'Write concise `awk` one-liners to sum columns, filter fields, and format reports.',
            'Transform JSON APIs cleanly with `jq` and batch-process files safely via `find -print0 | xargs -0`.'
          ],
          prerequisites: ['Bash Scripting Foundations'],
          explanationSections: [
            {
              heading: 'Chinsinsi Cha Redirection Order: `> out.log 2>&1` vs `2>&1 > out.log`',
              headingEn: 'Why `cmd > file.log 2>&1` Works While `cmd 2>&1 > file.log` Fails',
              body: 'Redirection imawerengedwa kuchokera kumanzere kupita kumanja! Mukalemba `> file.log 2>&1`, choyamba stdout (`1`) imapita ku `file.log`, kenako stderr (`2`) imalozedwanso komwe stdout (`1`) ikupita (`file.log`). Ngati musinthana ndondomeko (`2>&1 > file.log`), stderr ikupitabe ku terminal!',
              bodyEn:
                'Shell redirections evaluate left-to-right: `> file.log 2>&1` first points FD 1 to `file.log`, then clones FD 1 onto FD 2 so both streams land in `file.log`. Modern Bash also supports `&> file.log`.'
            },
            {
              heading: '`awk` Column Aggregation ndi `jq` JSON Pipelines',
              headingEn: 'Columnar Reporting with `awk` & JSON Parsing with `jq`',
              body: '`awk \'$3 >= 500 { sum += $4; count++ } END { print count, sum }\' access.log` imawerengera ma 5xx errors ndi bytes zake popanda kugwiritsa ntchito Python! Ndipo `curl -s api/health | jq -r \'.services[] | select(.ok == false) | .name\'` imatulutsa services zokha zomwe zagwa.',
              bodyEn:
                '`awk` parses whitespace/delimiter fields (`$1`, `$2`, `$NF`) effortlessly with `BEGIN`/`END` accumulators, while `jq` filters, maps, and exports shell-ready raw strings (`-r`) from live REST APIs.'
            }
          ],
          terminology: [
            { term: 'stderr (FD 2)', english: 'Standard Error Stream', chichewa: 'Njira yodzipatula yomwe Linux imagwiritsa ntchito kutulutsa mauthenga a zolakwika.' },
            { term: 'jq', english: 'CLI JSON Processor', chichewa: 'Chida cha terminal chosefera ndi kukonza JSON ngati sed/awk za JSON.' }
          ],
          syntaxNotes: 'awk -F"," \'{total+=$3} END {print total}\' sales.csv | jq -r \'.items[].id\'',
          syntaxNotesEn: 'Use `find ... -print0 | xargs -0 -P 4` for parallel safe execution across filenames containing spaces.',
          codeExample: `// Simulating Unix Pipeline: grep 5xx | awk field sum | jq summary
const accessLog = [
  "2026-12-01 GET /api/courses 200 1400",
  "2026-12-01 POST /api/checkout 502 420",
  "2026-12-01 GET /api/learn 200 8900",
  "2026-12-01 POST /api/checkout 504 0",
  "2026-12-01 POST /api/webhook 500 310"
];

// Equivalent to: awk '$4 >= 500 { count++; bytes += $5; routes[$3]++ } END { ... }'
const summary = accessLog.reduce(
  (acc, line) => {
    const [, method, route, status, bytes] = line.split(" ");
    if (Number(status) >= 500) {
      acc.errorCount++;
      acc.errorBytes += Number(bytes);
      acc.byRoute[method + " " + route] = (acc.byRoute[method + " " + route] || 0) + 1;
    }
    return acc;
  },
  { errorCount: 0, errorBytes: 0, byRoute: {} }
);

console.log("awk + jq Pipeline Summary:", summary);`,
          lineByLine: [
            { line: 'if (Number(status) >= 500)', meaning: 'Ikufanana ndi `awk \'$4 >= 500 { ... }\'` pakuwerengera server errors.', meaningEn: 'Mirrors `awk \'$4 >= 500\'` aggregating failing routes in one streaming pass.' }
          ],
          expectedOutput: `awk + jq Pipeline Summary: {"errorCount":3,"errorBytes":730,"byRoute":{"POST /api/checkout":2,"POST /api/webhook":1}}`,
          practicalDemo: {
            scenarioTitle: 'Top-5 Bandwidth Heavy IPs One-Liner',
            scenarioTitleEn: 'Classic SysAdmin Pipeline: `awk | sort | uniq -c | sort -nr | head -5`',
            steps: ['Onani momwe Unix commands zing’onozing’ono zimaphatikizidwira ndi pipes `|`.'],
            stepsEn: ['Trace how small single-purpose tools compose into instant analytics.'],
            code: `console.log("awk '{print $1}' access.log | sort | uniq -c | sort -nr | head -n 5");
console.log("curl -s https://api.example/v1/nodes | jq -r '.[] | select(.cpu > 80) | .host'");`
          },
          commonMistakes: ['Kugwiritsa ntchito `sed -i` pa macOS popanda `""` (`sed -i "" \'s/a/b/\'` pa BSD/macOS vs `sed -i \'s/a/b/\'` pa GNU Linux).'],
          commonMistakesEn: ['Running `cat file | grep foo` unnecessarily (Useless Use of Cat) or skipping `-print0`/`-0` with `find | xargs`.'],
          troubleshooting: [
            {
              symptom: 'xargs: unmatched single quote; by default quotes are special to xargs',
              symptomEn: 'xargs breaks on spaces, apostrophes, or quotes in filenames',
              cause: 'Files zili ndi spaces kapena apostrophe ndipo simunagwiritse ntchito null-delimiter.',
              causeEn: 'Standard `xargs` splits on whitespace/quotes unless `-0` pairs with `-print0`.',
              fix: 'Gwiritsani ntchito `find . -name "*.log" -print0 | xargs -0 rm -f`.',
              fixEn: 'Always pair `find ... -print0` with `xargs -0` (and `-P 4` for parallelism).'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani `awk` command yowerengera sum ya column yachitatu mu `ledger.csv` (comma-separated).',
              promptEn: 'Write the `awk` one-liner summing column 3 of a comma-separated CSV file.',
              solution: `console.log("awk -F',' '{sum += $3} END {print sum}' ledger.csv");`
            }
          ],
          quiz: [
            {
              question: 'Kuti mutumize stdout ndi stderr zonse ku `build.log`, redirection yoyenera ndi iti?',
              questionEn: 'Which redirection syntax captures BOTH stdout (1) and stderr (2) into `build.log`?',
              options: ['cmd 2>&1 > build.log', 'cmd > build.log 2>&1', 'cmd 0> build.log'],
              optionsEn: ['cmd 2>&1 > build.log', 'cmd > build.log 2>&1', 'cmd 0> build.log'],
              correctIndex: 1,
              explanation: 'Left-to-right order matters: first redirect stdout to `build.log`, then bind stderr (`2`) to stdout (`&1`).',
              explanationEn: '`> build.log 2>&1` (or `&> build.log`) captures both standard output and error streams.'
            }
          ],
          assessment: {
            title: 'Log Stream Analytics',
            titleEn: 'CLI Pipeline Construction',
            prompt: 'Phatikizani `grep`, `awk`, ndi `jq` kuti muone momwe server errors zingasinthidwire kukhala JSON alert.',
            promptEn: 'Combine `grep`, `awk`, and `jq` conceptually to turn raw error logs into an alerting JSON payload.',
            passingCriteria: ['Correct stream filtering', 'Accurate column summation', 'Safe quoting & redirection'],
            passingCriteriaEn: ['Accurate awk field math', 'Valid jq output structuring', 'Proper stderr handling']
          },
          furtherReading: ['GNU Awk User’s Guide & jq Manual'],
          references: [{ label: 'jq Manual (stedolan)', url: 'https://jqlang.github.io/jq/manual/', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'linux-cron-timers-and-backup-scripts',
          title: 'Scheduled Automation: Crontab, `flock` Lockfiles, `systemd` Timers & `rsync`',
          titleEn: 'Scheduled Automation: Crontab, `flock` Lockfiles, `systemd` Timers & `rsync`',
          level: 'Advanced',
          duration: '30 min',
          sandboxType: 'javascript',
          introduction:
            'Kuyendetsa database backup nthawi ya 02:00 AM m’mawa pogwiritsa ntchito `cron` ndi chinthu chodziwika bwino. Koma bwanji ngati backup yatenga ola limodzi ndipo job yatsopano yayamba pamene yakale ikupitirira? Akatswiri amagwiritsa ntchito **`flock`** lockfiles, **`systemd` `.timer`** units, ndi **`rsync`** incremental backups!',
          introEn:
            'Nightly cron jobs silently corrupt backups or exhaust RAM when yesterday’s run stalls and overlaps today’s run. Production SREs guard scheduled scripts with `flock` advisory locks, migrate complex schedules to `systemd` `.timer` units (for automatic `journalctl` logging & `RandomizedDelaySec`), and sync deltas via `rsync`.',
          objectives: [
            'Kuwerenga 5-field Crontab schedules (`min hour dom month dow`) ndi PATH traps.',
            'Kuletsa overlapping cron jobs pogwiritsa ntchito `flock -n /var/lock/backup.lock`.',
            'Kusiyanitsa `cron` vs `systemd` `.timer` + incremental `rsync -avz --delete` backups.'
          ],
          objectivesEn: [
            'Decode 5-field Cron expressions (`m h dom mon dow`) cleanly.',
            'Eliminate overlapping job pileups using `flock -n` non-blocking locks.',
            'Prefer `systemd` `.timer` units with `Persistent=true` and safe `rsync` flags.'
          ],
          prerequisites: ['Bash Scripting & CLI Pipelines'],
          explanationSections: [
            {
              heading: 'Chifukwa Chake `systemd` Timers Ndi `flock` Amagonjetsa Legacy Cron',
              headingEn: 'Preventing Overlap with `flock` & Why `systemd` Timers Win in Production',
              body: 'Cron ikayamba job imodzi yomwe imachedwa, cron imayambanso yachiwiri ndi yachitatu mpaka RAM itatha! `flock -n /tmp/job.lock /usr/local/bin/backup.sh` imatsimikizira kuti instance **imodzi yokha** ingayende. Ndipo `systemd` timers zimasunga exit codes ndi logs mu `journalctl` ndi kuthandiza `Persistent=true` ngati server idazimitsidwa pa 02:00 AM.',
              bodyEn:
                '`flock -n /run/backup.lock` immediately aborts duplicate scheduled invocations if the previous run is still active. `systemd` timers go further: full `journalctl` logging, cgroup CPU/IO limits, and `Persistent=true` catch-up runs after server reboots.'
            }
          ],
          terminology: [
            { term: 'flock', english: 'File-Based Advisory Lock', chichewa: 'Command yomwe imatseka file kuti script isayende kawiri nthawi imodzi.' },
            { term: 'systemd .timer', english: 'Modern Cron Replacement', chichewa: 'Unit yomwe imayambitsa `.service` pa nthawi yoikika ndi logs zokwanira.' }
          ],
          syntaxNotes: '15 2 * * * /usr/bin/flock -n /var/lock/db.lock /srv/scripts/backup.sh >> /var/log/backup.log 2>&1',
          syntaxNotesEn: 'Cron fields: Minute (0-59) | Hour (0-23) | Day of Month (1-31) | Month (1-12) | Day of Week (0-7).',
          codeExample: `// Simulating Cron Expression Schedule Evaluator & flock Non-Blocking Lock
const activeLocks = new Set();

function runWithFlock(lockName, jobFn) {
  if (activeLocks.has(lockName)) {
    return "flock -n: Lock busy (" + lockName + "), skipping overlapping run cleanly!";
  }
  activeLocks.add(lockName);
  try {
    return jobFn();
  } finally {
    activeLocks.delete(lockName);
  }
}

// Simulate long-running lock held from 02:00 AM
activeLocks.add("/var/lock/pg_backup.lock");
console.log("02:15 AM Overlap Attempt:", runWithFlock("/var/lock/pg_backup.lock", () => "Running backup..."));

// Release lock then run next tick cleanly
activeLocks.delete("/var/lock/pg_backup.lock");
console.log("03:00 AM Clean Run:", runWithFlock("/var/lock/pg_backup.lock", () => "rsync + pg_dump succeeded (exit 0)"));`,
          lineByLine: [
            { line: 'if (activeLocks.has(lockName)) return ...', meaning: 'Ikufanana ndi `flock -n` imene imakaniza job yachiwiri isayambike.', meaningEn: 'Mirrors `flock -n` non-blocking lock exiting gracefully if prior job is still executing.' }
          ],
          expectedOutput: `02:15 AM Overlap Attempt: flock -n: Lock busy (/var/lock/pg_backup.lock), skipping overlapping run cleanly!
03:00 AM Clean Run: rsync + pg_dump succeeded (exit 0)`,
          practicalDemo: {
            scenarioTitle: 'Translating Crontab to `systemd` `.timer` (`OnCalendar`)',
            scenarioTitleEn: 'Modern `backup.timer` Unit Configuration',
            steps: ['Onani `OnCalendar=02:15`, `RandomizedDelaySec=120`, ndi `Persistent=true`.'],
            stepsEn: ['Configure jitter and missed-run catch-up via systemd timer directives.'],
            code: `console.log([
  "[Unit]",
  "Description=Nightly Database Backup Timer",
  "[Timer]",
  "OnCalendar=*-*-* 02:15:00",
  "RandomizedDelaySec=120",
  "Persistent=true",
  "[Install]",
  "WantedBy=timers.target"
].join("\\n"));`
          },
          commonMistakes: ['Kuyiwala trailing slash difference mu `rsync`: `rsync -av /src/ /dst/` (zofunikira) vs `rsync -av /src /dst/` (imapanga `/dst/src/`!).'],
          commonMistakesEn: ['Missing or adding a trailing `/` inconsistently in `rsync -av src/ dst/` vs `src dst/` and forgetting `MAILTO=""` or output redirection in crontab.'],
          troubleshooting: [
            {
              symptom: 'Cron job succeeds manually yet fails at 02:00 AM with "command not found"',
              symptomEn: 'Scheduled script fails inside Cron with command not found',
              cause: 'Cron imayenda ndi minimal `PATH=/usr/bin:/bin` popanda `/usr/local/bin` kapena nvm/pyenv.',
              causeEn: 'Cron runs with a bare minimal `PATH` and does not load user profile scripts.',
              fix: 'Ikani `PATH=/usr/local/bin:/usr/bin:/bin` pamwamba pa script kapena gwiritsani ntchito full binary paths.',
              fixEn: 'Declare explicit `PATH=` at top of crontab/script or invoke absolute binary paths.'
            }
          ],
          exercises: [
            {
              prompt: 'Kodi Cron expression ya **`0 */4 * * 1-5`** ikutanthauza kuti job idzayenda liti?',
              promptEn: 'When does the Cron expression **`0 */4 * * 1-5`** execute?',
              solution: `console.log("At minute 0 past every 4th hour (00:00, 04:00, 08:00...), Monday through Friday!");`
            }
          ],
          quiz: [
            {
              question: 'Ntchito ya `Persistent=true` mkati mwa `systemd` `.timer` file ndi chiyani?',
              questionEn: 'What does `Persistent=true` accomplish inside a `systemd` `.timer` unit?',
              options: ['Imasunga logs mu PDF', 'Ngati server idazimitsidwa pa nthawi ya timer, imayambitsa jobyo nthawi yomweyo server ikangotsegulidwa', 'Imafulumizitsa disk'],
              optionsEn: ['Exports PDF logs', 'Immediately triggers any missed scheduled run once the machine boots back up', 'Formats disks'],
              correctIndex: 1,
              explanation: 'Unlike standard `cron` which silently skips jobs missed during downtime, `Persistent=true` catches up on boot.',
              explanationEn: '`Persistent=true` writes the last-run timestamp so missed maintenance jobs run immediately after power recovery.'
            }
          ],
          assessment: {
            title: 'Bulletproof Backup Schedule',
            titleEn: 'Cron vs systemd Backup Plan',
            prompt: 'Fotokozani zigawo 3 zomwe zimateteza automated database backup kuti isasokoneze production server.',
            promptEn: 'Describe 3 safeguards preventing nightly automated backups from harming production uptime.',
            passingCriteria: ['flock concurrency lock', 'ionice / CPU quota or cgroup bounds', 'Verified restore test'],
            passingCriteriaEn: ['flock overlap prevention', 'Resource throttling (ionice/MemoryMax)', 'Isolated logging + restore test']
          },
          furtherReading: ['Linux Man Pages: systemd.timer(5), flock(1), rsync(1)'],
          references: [{ label: 'systemd.timer Documentation', url: 'https://www.freedesktop.org/software/systemd/man/systemd.timer.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'linux-mod-5-systemd-containers',
      tier: 'Professional',
      title: 'Gawo 5: systemd Services, Hardening & Containers From Scratch',
      titleEn: 'Module 5: systemd Service Sandboxing, `journalctl` & Linux Containers Internals',
      summary: 'systemd service units, Sandboxing (ProtectSystem=strict, MemoryMax), Namespaces, cgroups v2 & OverlayFS.',
      summaryEn: 'Supervise and sandbox Linux daemons with systemd, and demystify Docker/Podman using Namespaces, cgroups v2 & OverlayFS.',
      lessons: [
        L_SYSTEMD_PROFILING,
        CS_LINUX_PROCESSES_SIGNALS_SOCKETS,
        createLesson({
          slug: 'linux-systemd-hardening-and-timers',
          title: 'systemd Deep Hardening: Sandboxing, `MemoryMax`, `NoNewPrivileges` & `systemd-analyze`',
          titleEn: 'systemd Deep Hardening: Sandboxing, `MemoryMax`, `NoNewPrivileges` & `systemd-analyze`',
          level: 'Professional',
          duration: '32 min',
          sandboxType: 'javascript',
          introduction:
            'Kuyendetsa service monga non-root ndi sitepe yoyamba. Koma `systemd` ikhoza kutsekera web API yanu mkati mwa **kernel sandbox**: `ProtectSystem=strict` imasandutsa `/` kukhala read-only, `PrivateTmp=yes` imadzipatula `/tmp`, ndipo `MemoryMax=512M` imateteza memory leaks kuti isagwetse server!',
          introEn:
            'Beyond running as an unprivileged user, `systemd` can wrap every service in a zero-container kernel sandbox: `ProtectSystem=strict` mounts `/usr`/`/etc` read-only, `NoNewPrivileges=yes` blocks setuid escalation, `MemoryMax=` enforces cgroup limits, and `systemd-analyze security` scores every unit.',
          objectives: [
            'Kugwiritsa ntchito `ProtectSystem=strict`, `PrivateTmp=yes`, `NoNewPrivileges=yes`, ndi `ReadWritePaths=`.',
            'Kuyika cgroup RAM & CPU limits (`MemoryHigh=`, `MemoryMax=`, `CPUQuota=`) mwachindunji mu unit.',
            'Kuyeza chilolezo ndi boot performance ndi `systemd-analyze security` & `systemd-analyze blame`.'
          ],
          objectivesEn: [
            'Lock down daemon filesystem & privilege attack surface via `ProtectSystem=strict`, `PrivateTmp=yes`, and `NoNewPrivileges=yes`.',
            'Enforce per-service cgroup caps (`MemoryMax=`, `CPUQuota=`) cleanly.',
            'Audit service exposure with `systemd-analyze security <unit>`.'
          ],
          prerequisites: ['systemd Services & journalctl'],
          explanationSections: [
            {
              heading: 'Defense-in-Depth ndi `ProtectSystem=strict`',
              headingEn: 'Sandboxing Compromised Web Daemons via `systemd` Directives',
              body: 'Ngati hacker apeza bug mu Node kapena Python app yanu, `ProtectSystem=strict` imawaletsa kulemba ku `/etc`, `/usr`, kapena `/var` kupatula folders zokha zomwe mwalola mwachindunji ndi `ReadWritePaths=/var/lib/myapp`! Ndipo `ProtectHome=yes` imatseka `/home` folders zonse.',
              bodyEn:
                'If a vulnerability compromises a web app, `ProtectSystem=strict` + `ProtectHome=yes` + `NoNewPrivileges=yes` traps the attacker in a read-only filesystem without `sudo`/setuid escalation, allowing writes solely under explicit `ReadWritePaths=`.'
            }
          ],
          terminology: [
            { term: 'ProtectSystem=strict', english: 'Read-Only Filesystem Sandbox', chichewa: 'Lamulo la systemd lomwe limatsekera disk yonse kukhala read-only kupatula `ReadWritePaths`.' },
            { term: 'MemoryMax=', english: 'Service cgroup RAM Hard Cap', chichewa: 'Malire a RAM omwe kernel ikumanga pa service imodzi kuti isawononge server yonse.' }
          ],
          syntaxNotes: 'ProtectSystem=strict | PrivateTmp=yes | NoNewPrivileges=yes | MemoryMax=512M | systemd-analyze security api.service',
          syntaxNotesEn: 'Use `systemctl edit api.service` (override drop-in) instead of directly modifying vendor files in `/lib/systemd/system/`.',
          codeExample: `// Simulating systemd-analyze security scorer on unit directives
function auditSystemdUnit(directives) {
  let riskScore = 10.0; // Lower is safer (0.0 = ultra-locked, 10.0 = fully exposed root)
  const notes = [];
  if (directives.User && directives.User !== "root") { riskScore -= 2.5; notes.push("OK: Non-root User=" + directives.User); }
  if (directives.NoNewPrivileges) { riskScore -= 1.5; notes.push("OK: NoNewPrivileges=yes"); }
  if (directives.ProtectSystem === "strict") { riskScore -= 2.5; notes.push("OK: ProtectSystem=strict"); }
  if (directives.PrivateTmp) { riskScore -= 1.0; notes.push("OK: PrivateTmp=yes"); }
  if (directives.MemoryMax) { riskScore -= 1.0; notes.push("OK: Bounded MemoryMax=" + directives.MemoryMax); }
  return { exposureScore: Number(riskScore.toFixed(1)), rating: riskScore <= 3 ? "SAFE" : "NEEDS_HARDENING", notes };
}

console.log("Bare Default Unit:", auditSystemdUnit({ User: "root" }));
console.log("Hardened Unit:", auditSystemdUnit({ User: "apiuser", NoNewPrivileges: true, ProtectSystem: "strict", PrivateTmp: true, MemoryMax: "512M" }));`,
          lineByLine: [
            { line: 'auditSystemdUnit(...)', meaning: 'Ikufanana ndi `systemd-analyze security` yomwe imayang’ana security gaps.', meaningEn: 'Mirrors `systemd-analyze security` scoring filesystem, privilege, and cgroup boundaries.' }
          ],
          expectedOutput: `Bare Default Unit: {"exposureScore":10,"rating":"NEEDS_HARDENING","notes":[]}
Hardened Unit: {"exposureScore":1.5,"rating":"SAFE","notes":["OK: Non-root User=apiuser",...]}`,
          practicalDemo: {
            scenarioTitle: 'Zero-Edit Vendor Overrides (`systemctl edit`)',
            scenarioTitleEn: 'Safe Drop-In Overrides (`/etc/systemd/system/nginx.service.d/override.conf`)',
            steps: ['Musasinthe `/lib/systemd/system/...` (pakuti `apt upgrade` imafufuta!).', 'Gwiritsani ntchito `sudo systemctl edit nginx`.'],
            stepsEn: ['Never edit `/lib/systemd/system`; add drop-in overrides via `systemctl edit`.'],
            code: `console.log("Drop-in file: /etc/systemd/system/nginx.service.d/limits.conf");
console.log("[Service]\\nLimitNOFILE=65536\\nMemoryMax=1G");`
          },
          commonMistakes: ['Kusintha `/lib/systemd/system/` units mwachindunji (zimafufutidwa ndi `apt upgrade`!) m’malo mwa `systemctl edit`.'],
          commonMistakesEn: ['Editing `/lib/systemd/system/*.service` directly (overwritten during package updates) instead of `systemctl edit <service>` drop-ins.'],
          troubleshooting: [
            {
              symptom: 'EROFS: Read-only file system when app tries writing uploads/logs',
              symptomEn: 'App throws Read-only file system error after enabling ProtectSystem=strict',
              cause: '`ProtectSystem=strict` idatseka folders zonse kupatula `/dev`, `/proc`, `/sys`.',
              causeEn: '`ProtectSystem=strict` mounts the whole hierarchy read-only unless whitelisted.',
              fix: 'Onjezerani `ReadWritePaths=/var/lib/myapp /var/log/myapp` mu `.service`.',
              fixEn: 'Add explicit `ReadWritePaths=/var/lib/myapp` to the unit `[Service]` block.'
            }
          ],
          exercises: [
            {
              prompt: 'Kuti mugwire `systemd` logs za vuto zokha (Priority = Error) za service `postgresql` m’maola awiri apitawo, command ndi iti?',
              promptEn: 'Which `journalctl` command shows only error-level (`err`) logs for `postgresql` in the last 2 hours?',
              solution: `console.log('journalctl -u postgresql -p err --since "2 hours ago"');`
            }
          ],
          quiz: [
            {
              question: 'Chifukwa chiyani tikuyenera kugwiritsa ntchito `systemctl edit nginx` m’malo mosintha `/lib/systemd/system/nginx.service`?',
              questionEn: 'Why should overrides live in `systemctl edit` drop-ins rather than `/lib/systemd/system/`?',
              options: ['Package updates (`apt`/`dnf`) amasinthanso files za `/lib/systemd/system/` ndikuchotsa zomwe mudalemba', 'Drop-ins alibe root owner', 'Zimatenga RAM yochepa'],
              optionsEn: ['OS package upgrades overwrite `/lib/systemd/system/`, erasing manual edits, whereas `/etc/systemd/system/*.d/` persists', 'Drop-ins need no root', 'Uses less RAM'],
              correctIndex: 0,
              explanation: '`/etc/systemd/system/<unit>.d/override.conf` safely survives OS package upgrades.',
              explanationEn: 'Drop-ins under `/etc/systemd/system/` override vendor defaults cleanly across upgrades.'
            }
          ],
          assessment: {
            title: 'Production Sandbox Profile',
            titleEn: 'systemd Hardening Spec',
            prompt: 'Lembani directives 5 zoteteza public Node/Python API unit file.',
            promptEn: 'Specify 5 `systemd` hardening directives isolating an internet-facing API.',
            passingCriteria: ['User=nonroot', 'ProtectSystem=strict + ReadWritePaths', 'NoNewPrivileges=yes + MemoryMax'],
            passingCriteriaEn: ['Non-root User=', 'ProtectSystem=strict + ReadWritePaths', 'NoNewPrivileges, PrivateTmp & MemoryMax']
          },
          furtherReading: ['systemd.exec(5) Sandboxing Documentation'],
          references: [{ label: 'systemd.exec Docs', url: 'https://www.freedesktop.org/software/systemd/man/systemd.exec.html', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'linux-containers-namespaces-cgroups-overlayfs',
          title: 'Linux Containers From Scratch: Namespaces, `cgroups v2` & `OverlayFS`',
          titleEn: 'Linux Containers From Scratch: Namespaces, `cgroups v2` & `OverlayFS`',
          level: 'Professional',
          duration: '36 min',
          sandboxType: 'javascript',
          introduction:
            'Kodi Docker kapena Podman ndi magic kapena Virtual Machine? **Ayi!** Container iliyonse ndi Linux process wamba yomwe ili ndi zinthu zitatu za Linux Kernel: **Namespaces** (zomwe zimabisa dziko lina), **cgroups v2** (zomwe zimamanga malire a CPU & RAM), ndi **OverlayFS** (layered copy-on-write rootfs).',
          introEn:
            'Containers are not lightweight virtual machines—they are ordinary Linux processes sharing the host kernel, isolated by three native Linux Kernel primitives: **Namespaces** (visibility walls), **cgroups v2** (CPU/RAM/PID quotas), and **OverlayFS** (copy-on-write layered images).',
          objectives: [
            'Kumvetsa Namespaces: `pid`, `net`, `mnt`, `uts`, `ipc`, ndi `user` (rootless containers).',
            'Kumvetsa `cgroups v2` (`/sys/fs/cgroup/`) poyika `memory.max` ndi `cpu.max` quotas.',
            'Kumvetsa momwe `OverlayFS` imagwirizanitsa Read-Only `lowerdir` layers ndi Writable `upperdir`.'
          ],
          objectivesEn: [
            'Explain each Linux Namespace (`pid`, `net`, `mnt`, `uts`, `user`) and inspect them with `unshare` / `lsns`.',
            'Control CPU throttling and RAM hard caps natively via `cgroups v2` controllers.',
            'Trace how `OverlayFS` merges immutable image layers (`lowerdir`) with container writes (`upperdir`).'
          ],
          prerequisites: ['Kernel Syscalls, Filesystems & systemd'],
          explanationSections: [
            {
              heading: 'Namespaces (Zomwe Process Itha Kuona) + `cgroups v2` (Zomwe Itha Kugwiritsa Ntchito)',
              headingEn: 'Namespaces Isolate Visibility; `cgroups v2` Meter Resources',
              body: 'Mkati mwa `PID` Namespace, container imaona app yake ngati **PID 1** yokha ngakhale pa host server ili PID 24810! Mkati mwa `NET` Namespace, imakhala ndi `eth0` ndi IP yake. Koma popanda `cgroups v2` (`memory.max`, `pids.max`), container ikhoza kutenga 100% ya RAM ya host server yonse!',
              bodyEn:
                'A `pid` namespace gives a container its own isolated PID 1 tree; a `net` namespace creates private interfaces and routing tables; `user` namespaces map container UID 0 safely to an unprivileged host UID. Meanwhile, `cgroups v2` enforces unified CPU, memory, and I/O limits.'
            },
            {
              heading: 'OverlayFS: Chinsinsi Cha Docker Layers',
              headingEn: 'Zero-Copy Image Sharing via OverlayFS',
              body: 'Mukayendetsa containers 10 za Ubuntu/Node, Linux siikopera 500MB ka 10! Onse amagawana read-only `lowerdir` base layers; pamene container imalemba log file, OverlayFS imasunga kusinthako kokha mu `upperdir` yake.',
              bodyEn:
                'OverlayFS stacks read-only image layers (`lowerdir`) beneath one thin per-container writable layer (`upperdir`), delivering copy-on-write instant container startup.'
            }
          ],
          terminology: [
            { term: 'Linux Namespaces', english: 'Kernel Resource Visibility Isolation', chichewa: 'Mipanda ya kernel yomwe imachititsa process iziona ma PID, network, ndi mounts zake zokha.' },
            { term: 'OverlayFS', english: 'Union Copy-on-Write Filesystem', chichewa: 'Filesystem yomwe imaphatikiza image layers (lowerdir) ndi writable container layer (upperdir).' }
          ],
          syntaxNotes: 'unshare --pid --fork --mount-proc bash | mount -t overlay overlay -o lowerdir=img,upperdir=diff,workdir=work merged',
          syntaxNotesEn: 'Inspect active namespaces via `lsns` and cgroup v2 memory limits under `/sys/fs/cgroup/*/memory.max`.',
          codeExample: `// Simulating OverlayFS Copy-on-Write + cgroups v2 Memory Quota Enforcement
const lowerImageLayer = { "/etc/os-release": "Alpine 3.20", "/usr/bin/node": "v22" };
const upperContainerDiff = {};
const deletedWhiteouts = new Set();

function writeFile(path, content) {
  deletedWhiteouts.delete(path);
  upperContainerDiff[path] = content; // Copy-on-write into upperdir only!
}

function readFile(path) {
  if (deletedWhiteouts.has(path)) return "ENOENT (whiteout)";
  return path in upperContainerDiff ? upperContainerDiff[path] : lowerImageLayer[path] || "ENOENT";
}

writeFile("/var/log/api.log", "Container boot OK");
console.log("Lower base untouched:", Object.keys(lowerImageLayer));
console.log("Merged view /usr/bin/node:", readFile("/usr/bin/node"));
console.log("Merged view /var/log/api.log:", readFile("/var/log/api.log"));`,
          lineByLine: [
            { line: 'upperContainerDiff[path] = content', meaning: 'Lower image layer siikhudzidwa; zosintha zokha zimalowa mu upperdir.', meaningEn: 'Copy-on-Write writes only to `upperdir`, keeping shared `lowerdir` immutable.' }
          ],
          expectedOutput: `Lower base untouched: ["/etc/os-release","/usr/bin/node"]
Merged view /usr/bin/node: v22
Merged view /var/log/api.log: Container boot OK`,
          practicalDemo: {
            scenarioTitle: 'Setting a Raw `cgroups v2` 256MB Memory Cap',
            scenarioTitleEn: 'Inspecting Linux `unshare` & `cgroups v2` Files',
            steps: ['Pangani cgroup folder pansi pa `/sys/fs/cgroup`.', 'Lembani `memory.max` ndi PID.'],
            stepsEn: ['Create a cgroup v2 directory and write resource ceilings.'],
            code: `console.log("mkdir /sys/fs/cgroup/api_box");
console.log("echo $((256 * 1024 * 1024)) > /sys/fs/cgroup/api_box/memory.max");
console.log("echo 100 > /sys/fs/cgroup/api_box/pids.max  # Prevents fork bombs!");`
          },
          commonMistakes: ['Kuyendetsa container monga UID 0 (root) popanda User Namespaces kapena `USER nonroot` mu Dockerfile — ngati attacker atuluka container, amakhala root pa host!'],
          commonMistakesEn: ['Running container processes as `root` without User Namespace remapping or dropping capabilities, and ignoring `pids.max` against fork bombs.'],
          troubleshooting: [
            {
              symptom: 'Container killed with Exit Code 137 right after startup',
              symptomEn: 'Container exits with Exit Code 137 (SIGKILL)',
              cause: 'Container yapyola `memory.max` ya `cgroups v2` ndipo Kernel OOM Killer yayipha (128 + SIGKILL 9 = 137)!',
              causeEn: 'The container exceeded its cgroup `memory.max` limit and the kernel OOM Killer delivered SIGKILL (128 + 9 = 137).',
              fix: 'Onani `dmesg | grep -i oom` ndikukweza memory limit kapena kukonza memory leak.',
              fixEn: 'Verify via `dmesg -T | grep -i oom` and tune heap limits (`--max-old-space-size`) or raise memory quota.'
            }
          ],
          exercises: [
            {
              prompt: 'Ngati Docker container iwonetsa **Exit Code 137**, ndi Linux Signal iti imene inapha process ndipo chifukwa chake ndi chiyani?',
              promptEn: 'What does Container **Exit Code 137** signify at the Linux kernel signal level?',
              solution: `console.log("137 = 128 + 9 (SIGKILL) — almost always triggered by cgroup OOM Killer hitting memory.max!");`
            }
          ],
          quiz: [
            {
              question: 'Mkati mwa Linux Container, chida chiti chomwe chimamanga malire a CPU ndi RAM kuti container imodzi isadye RAM ya host yonse?',
              questionEn: 'Which Linux kernel feature enforces CPU and memory resource caps on a container?',
              options: ['OverlayFS', 'Control Groups (`cgroups v2`)', 'crontab'],
              optionsEn: ['OverlayFS', 'Control Groups (`cgroups v2`)', 'crontab'],
              correctIndex: 1,
              explanation: 'Namespaces control what a process sees; `cgroups v2` controls how much CPU, RAM, PIDs, and I/O it may consume.',
              explanationEn: '`cgroups v2` meters and caps CPU, RAM, I/O, and PID usage across process groups.'
            }
          ],
          assessment: {
            title: 'Container Isolation Architecture',
            titleEn: 'Kernel Primitives Deep Dive',
            prompt: 'Fotokozani udindo wa Namespaces, `cgroups v2`, ndi `OverlayFS` popanga isolated container.',
            promptEn: 'Contrast the distinct roles of Namespaces, `cgroups v2`, and `OverlayFS` in Linux containers.',
            passingCriteria: ['Visibility isolation (Namespaces)', 'Resource quotas (cgroups v2)', 'Layered CoW rootfs (OverlayFS)'],
            passingCriteriaEn: ['Namespaces isolate views', 'cgroups v2 cap resources', 'OverlayFS layers filesystems']
          },
          furtherReading: ['Linux Kernel Admin Guide: cgroups v2 & namespaces(7)'],
          references: [{ label: 'Linux Kernel cgroups v2 Docs', url: 'https://docs.kernel.org/admin-guide/cgroup-v2.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'linux-mod-6-networking-security',
      tier: 'Professional',
      title: 'Gawo 6: Linux Networking (`ip`, `ss`, `dig`), `nftables` & SSH Hardening',
      titleEn: 'Module 6: Production Linux Networking, `nftables` Firewalls & SSH Hardening',
      summary: 'ip addr/route, ss -tulpn, dig, nftables/ufw stateful firewalls, tcpdump, Ed25519 SSH keys & Local/Remote SSH Tunnels.',
      summaryEn: 'Troubleshoot Linux sockets and routes (`ip`, `ss`, `dig`, `tcpdump`), configure `nftables`/`ufw` firewalls, and harden SSH.',
      lessons: [
        createLesson({
          slug: 'linux-networking-ss-ip-dns-nftables',
          title: 'Linux Networking & Firewalls: `ip`, `ss -tulpn`, `dig`, `tcpdump` & `nftables`',
          titleEn: 'Linux Networking & Firewalls: `ip`, `ss -tulpn`, `dig`, `tcpdump` & `nftables`',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Pamene web server yanu siikufikika kuchokera pa intaneti, mukufunika kudziwa komwe packet ikulephera: interface (`ip addr`), routing (`ip route`), DNS (`dig`), listening socket bind (`127.0.0.1` vs `0.0.0.0` mu `ss -tulpn`), kapena firewall (`nftables`/`ufw`).',
          introEn:
            'Debug Linux connectivity methodically from Layer 2/3 up to L7: inspect interfaces & routes (`ip a`, `ip r`), verify bound ports (`ss -tulpn` replacing deprecated `netstat`), trace DNS (`dig`), capture packets (`tcpdump`), and lock down ingress via stateful `nftables`/`ufw` rules.',
          objectives: [
            'Kugwiritsa ntchito `ip addr`, `ip route`, ndi `ss -tulpn` kuona ngati port yamangidwa pa `127.0.0.1` kapena `0.0.0.0`.',
            'Kuyesa DNS propagation ndi records pogwiritsa ntchito `dig +short` ndi `resolvectl status`.',
            'Kupanga stateful firewall policy (`drop` by default, allow `established,related`, `22`, `80`, `443`).'
          ],
          objectivesEn: [
            'Inspect interfaces, routes, and listening TCP/UDP sockets cleanly using `ip` and `ss -tulpn`.',
            'Diagnose DNS resolution vs socket binding (`127.0.0.1` vs `0.0.0.0`) issues rapidly.',
            'Construct stateful default-deny ingress firewalls with `nftables` or `ufw`.'
          ],
          prerequisites: ['Operating Systems & Network Basics'],
          explanationSections: [
            {
              heading: 'Chifukwa Chake App Ikuyenda Pa Server Koma Ikukanidwa Kunja (`127.0.0.1` vs `0.0.0.0`)',
              headingEn: 'Loopback Bind Trap (`127.0.0.1:3000` vs `0.0.0.0:3000`) & Stateful Firewalls',
              body: '`ss -tulpn` ikakuwonetsani `127.0.0.1:3000`, pulogalamu ikumvera pa loopback yokha (yabwino ngati Nginx ikuchita reverse proxy, koma yoyipa ngati ikufunika direct access). Komanso stateful `nftables` rule `ct state established,related accept` imalola return traffic popanda kutsegula ephemeral ports!',
              bodyEn:
                '`ss -tulpn` immediately reveals whether a daemon bound only loopback (`127.0.0.1`, reachable solely locally or via Nginx proxy) versus all NICs (`0.0.0.0` / `[::]`). Stateful `nftables` inspects connection tracking (`ct state established,related`) so outbound replies pass without opening arbitrary high ports.'
            }
          ],
          terminology: [
            { term: 'ss -tulpn', english: 'Socket Statistics Utility', chichewa: 'Command yamakono yolowa m’malo mwa netstat yowonera listening TCP/UDP ports ndi PIDs.' },
            { term: 'nftables', english: 'Modern Kernel Packet Filter', chichewa: 'Firewall framework yamakono ya Linux yolowa m’malo mwa legacy iptables.' }
          ],
          syntaxNotes: 'ss -tulpn | ip route get 1.1.1.1 | dig +short A softkhlome.vercel.app | sudo tcpdump -ni eth0 port 443',
          syntaxNotesEn: 'Use `ss` (from `iproute2`) instead of deprecated `netstat`/`ifconfig`; verify stateful `ct state established,related` first in firewalls.',
          codeExample: `// Simulating ss -tulpn Socket Audit + Stateful Firewall Evaluator
const listeningSockets = [
  { proto: "tcp", localAddr: "127.0.0.1", port: 5432, proc: "postgres" },
  { proto: "tcp", localAddr: "0.0.0.0", port: 443, proc: "nginx" },
  { proto: "tcp", localAddr: "0.0.0.0", port: 22, proc: "sshd" }
];
const allowedIngressPorts = new Set([22, 80, 443]);

function testExternalConnect(targetPort) {
  const sock = listeningSockets.find(s => s.port === targetPort);
  if (!sock) return "RST (Connection refused: nothing listening on port " + targetPort + ")";
  if (sock.localAddr === "127.0.0.1") return "BLOCKED (Bound to loopback 127.0.0.1 only — safe DB isolation!)";
  if (!allowedIngressPorts.has(targetPort)) return "DROPPED by nftables default-deny policy";
  return "ESTABLISHED -> Reached " + sock.proc + " on port " + targetPort;
}

console.log("Port 443:", testExternalConnect(443));
console.log("Port 5432:", testExternalConnect(5432));
console.log("Port 3000:", testExternalConnect(3000));`,
          lineByLine: [
            { line: 'if (sock.localAddr === "127.0.0.1")', meaning: 'Postgres yomwe ili pa `127.0.0.1:5432` siyifikika pa intaneti — chitetezo chabwino!', meaningEn: 'Keeping DBs bound to `127.0.0.1` provides defense-in-depth alongside firewall rules.' }
          ],
          expectedOutput: `Port 443: ESTABLISHED -> Reached nginx on port 443
Port 5432: BLOCKED (Bound to loopback 127.0.0.1 only — safe DB isolation!)
Port 3000: RST (Connection refused: nothing listening on port 3000)`,
          practicalDemo: {
            scenarioTitle: 'Minimal Production `nftables` Ruleset (`/etc/nftables.conf`)',
            scenarioTitleEn: 'Clean Stateful `nftables` Server Firewall',
            steps: ['Tsekerezani zonse (`policy drop`) pokhapokha `lo`, `established`, `22`, `80`, `443`.'],
            stepsEn: ['Apply default-drop ingress allowing loopback, established flows, SSH, and HTTPS.'],
            code: `console.log([
  "table inet filter {",
  "  chain input {",
  "    type filter hook input priority 0; policy drop;",
  "    iifname \\"lo\\" accept",
  "    ct state established,related accept",
  "    tcp dport { 22, 80, 443 } accept",
  "  }",
  "}"
].join("\\n"));`
          },
          commonMistakes: ['Kuyatsa firewall (`ufw enable` kapena `nft`) musanawonjezere rule ya SSH port 22 — mukutsekereza nokha kunja kwa cloud VM!'],
          commonMistakesEn: ['Applying a `policy drop` firewall rule BEFORE allowing your SSH port (22), locking yourself completely out of a remote cloud server.'],
          troubleshooting: [
            {
              symptom: 'Timeout connecting externally yet `curl http://localhost:3000` works on server',
              symptomEn: 'curl localhost works, external traffic times out',
              cause: 'Firewall ikudula packets kapena app yamangidwa ku `127.0.0.1` m’malo mwa `0.0.0.0`.',
              causeEn: 'Either app listens on `127.0.0.1` only (`ss -tulpn`), or `nftables`/cloud security group drops the port.',
              fix: 'Yang’anani `ss -tulpn`, `nft list ruleset`, ndi cloud VPC Security Group.',
              fixEn: 'Check `ss -tulpn` bind address, host firewall rules, and cloud VPC ingress rules.'
            }
          ],
          exercises: [
            {
              prompt: 'Command iti yomwe imakuthandizani kudziwa ngati port 5432 ikumvera pa `127.0.0.1` kapena `0.0.0.0`?',
              promptEn: 'Which single command reveals both listening ports, IP bind addresses, and owning PIDs?',
              solution: `console.log("sudo ss -tulpn");`
            }
          ],
          quiz: [
            {
              question: 'Pansi pa default-drop `nftables` input chain, ngati muyiwala `ct state established,related accept`, chidzachitika ndi chiyani?',
              questionEn: 'What breaks if you omit `ct state established,related accept` in a default-drop firewall?',
              options: ['Mayankho (return packets) a outbound `apt update` kapena `curl` connections anu omwe adzatsekedwa pobwera', 'Disk idzadzaza', 'SSH ikhala yofulumira'],
              optionsEn: ['Return packets for your server’s own outbound requests (`apt`, `curl`, DNS) will be dropped', 'Disk fills up', 'SSH accelerates'],
              correctIndex: 0,
              explanation: 'Stateful connection tracking (`ct state established,related`) permits replies to traffic your host initiated.',
              explanationEn: 'Without stateful tracking, incoming reply packets to outbound requests hit the default-drop rule.'
            }
          ],
          assessment: {
            title: 'Network Reachability Playbook',
            titleEn: '5-Step Connectivity Diagnostics',
            prompt: 'Lembani commands 5 zosanthulira server yomwe ikulephera kulumikizana ndi external payment gateway API.',
            promptEn: 'List 5 diagnostic commands tracing why a host cannot reach an external HTTPS payment API.',
            passingCriteria: ['ip r (routing)', 'dig (DNS)', 'ss / nc / curl -v', 'nftables / tcpdump'],
            passingCriteriaEn: ['Route check (ip r)', 'DNS lookup (dig)', 'Port/TLS check (curl -v / nc)', 'Firewall & packet trace']
          },
          furtherReading: ['nftables Wiki & iproute2 Documentation'],
          references: [{ label: 'Netfilter nftables Wiki', url: 'https://wiki.nftables.org/', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'linux-ssh-hardening-tunnels-and-selinux',
          title: 'SSH Hardening (Ed25519), Port Forwarding (`-L`/`-R`), Fail2Ban & SELinux/AppArmor',
          titleEn: 'SSH Hardening (Ed25519), Port Forwarding (`-L`/`-R`), Fail2Ban & SELinux/AppArmor',
          level: 'Professional',
          duration: '30 min',
          sandboxType: 'javascript',
          introduction:
            'Server iliyonse pa intaneti imalandira zikwizikwi za SSH brute-force attacks tsiku ndi tsiku. Akatswiri amazimitsa password login yonse, amagwiritsa ntchito **Ed25519 SSH keys**, amachita debug production PostgreSQL pogwiritsa ntchito encrypted **SSH Tunnel (`ssh -L`)** m’malo motsegula port 5432 pa intaneti, komanso kumvetsa MAC (AppArmor/SELinux).',
          introEn:
            'Every public Linux box faces automated SSH brute-force probes within minutes of boot. Lock SSH down with `Ed25519` keypairs, disable password/root logins (`sshd -T`), reach internal DBs safely via encrypted SSH Port Forwarding (`-L`), and understand Mandatory Access Control (AppArmor/SELinux).',
          objectives: [
            'Kupanga strong `ssh-keygen -t ed25519` keys ndi kuumitsa `/etc/ssh/sshd_config`.',
            'Kulumikiza local tool ku private remote PostgreSQL DB via `ssh -L 5433:127.0.0.1:5432 user@host`.',
            'Kumvetsa Mandatory Access Control (AppArmor pa Ubuntu, SELinux pa RHEL/Fedora).'
          ],
          objectivesEn: [
            'Generate `ed25519` SSH keys and harden `sshd_config` (`PasswordAuthentication no`, `PermitRootLogin no`).',
            'Create secure encrypted tunnels via `ssh -N -L localPort:target:remotePort` without exposing DB ports.',
            'Understand AppArmor/SELinux Mandatory Access Control (`getenforce`, `aa-status`).'
          ],
          prerequisites: ['Linux Networking & Firewalls'],
          explanationSections: [
            {
              heading: 'Kutsegula Private Database Mosatsegula Port 5432 Pa Intaneti (`ssh -L`)',
              headingEn: 'Zero-Exposure Database Debugging via SSH Local Port Forwarding (`-L`)',
              body: 'Musatsegule port 5432 kapena Redis 6379 pa firewall! Bwino lake gwiritsani ntchito `ssh -N -L 15432:127.0.0.1:5432 deploy@prod-server`. Tsopano pgAdmin kapena `psql -h localhost -p 15432` pa laptop yanu imadutsa mkati mwa encrypted SSH tunnel kupita ku `127.0.0.1:5432` ya pa server!',
              bodyEn:
                'Instead of opening PostgreSQL port 5432 to the public internet, tunnel locally with `ssh -N -L 15432:127.0.0.1:5432 deploy@server`. Traffic rides end-to-end encrypted inside SSH and exits locally on the server loopback.'
            }
          ],
          terminology: [
            { term: 'Ed25519 Key', english: 'Elliptic-Curve SSH Key', chichewa: 'Mtundu wamakono komanso wotetezeka kwambiri wa SSH public/private key.' },
            { term: 'SSH Tunnel (-L)', english: 'Local Port Forwarding', chichewa: 'Njira yotumizira connection ya pa laptop yanu mkati mwa SSH encrypted pipe.' }
          ],
          syntaxNotes: 'ssh-keygen -t ed25519 -C "dev@company" | sshd -t (syntax test) | ssh -N -L 15432:127.0.0.1:5432 user@host',
          syntaxNotesEn: 'Always run `sudo sshd -t` and test a second terminal login BEFORE closing your active SSH session.',
          codeExample: `// Simulating sshd_config Hardening Compliance Audit
function checkSshdConfig(cfg) {
  const issues = [];
  if (cfg.PermitRootLogin !== "no") issues.push("CRITICAL: Set PermitRootLogin no");
  if (cfg.PasswordAuthentication !== "no") issues.push("HIGH: Set PasswordAuthentication no (require SSH keys)");
  if (!cfg.AllowUsers || cfg.AllowUsers.length === 0) issues.push("WARN: Restrict AllowUsers");
  return { secure: issues.length === 0, issues };
}

console.log("Default VPS:", checkSshdConfig({ PermitRootLogin: "yes", PasswordAuthentication: "yes" }));
console.log("Hardened Host:", checkSshdConfig({ PermitRootLogin: "no", PasswordAuthentication: "no", AllowUsers: ["deploy"] }));`,
          lineByLine: [
            { line: 'PasswordAuthentication !== "no"', meaning: 'Ikachepa brute-force attacks 99% chifukwa password logins zimazimitsidwa.', meaningEn: 'Disabling password auth stops dictionary/credential-stuffing bots cold.' }
          ],
          expectedOutput: `Default VPS: {"secure":false,"issues":["CRITICAL: Set PermitRootLogin no","HIGH: Set PasswordAuthentication no (require SSH keys)","WARN: Restrict AllowUsers"]}
Hardened Host: {"secure":true,"issues":[]}`,
          practicalDemo: {
            scenarioTitle: 'Safe `sshd_config` Rollout Workflow',
            scenarioTitleEn: 'Drop-In Hardening Without Locking Yourself Out',
            steps: ['Ikani SSH public key mu `~/.ssh/authorized_keys` (chmod `600`).', 'Yesani login yatsopano musanazimitse passwords!'],
            stepsEn: ['Verify key login works in a second terminal BEFORE turning off PasswordAuthentication.'],
            code: `console.log("1. ssh-copy-id -i ~/.ssh/id_ed25519.pub deploy@host");
console.log("2. Test fresh SSH terminal while keeping Session 1 open!");
console.log("3. sudo sshd -t && sudo systemctl reload ssh");`
          },
          commonMistakes: ['`~/.ssh/authorized_keys` ikakhala ndi permission `777` kapena `664`, `sshd` imakana kukula kwa key chifukwa cha StrictModes! Iyani `.ssh` kukhala `700` ndi `authorized_keys` kukhala `600`.'],
          commonMistakesEn: ['Setting `chmod 777` on `~/.ssh` or `authorized_keys` — `sshd` StrictModes rejects keys silently unless `~/.ssh` is `0700` and `authorized_keys` is `0600`.'],
          troubleshooting: [
            {
              symptom: 'Permission denied (publickey) even after pasting public key',
              symptomEn: 'SSH rejects valid public key silently',
              cause: 'Permissions za `~/.ssh` kapena `authorized_keys` ndizotseguka kwambiri (group/other writeable).',
              causeEn: '`sshd` refuses keys if home dir, `~/.ssh` (>700), or `authorized_keys` (>600) are writable by others.',
              fix: 'Chitani `chmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys`.',
              fixEn: 'Enforce `chmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys`.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani `ssh` command yotumizira remote private Redis (`127.0.0.1:6379` pa server) ku laptop yanu pa `localhost:16379`.',
              promptEn: 'Write the SSH local port-forwarding command exposing remote `127.0.0.1:6379` on local port `16379`.',
              solution: `console.log("ssh -N -L 16379:127.0.0.1:6379 deploy@prod-server");`
            }
          ],
          quiz: [
            {
              question: 'Zololeza zenizeni (octal permissions) za `~/.ssh` directory ndi `~/.ssh/authorized_keys` ndi ziti?',
              questionEn: 'What permissions do OpenSSH StrictModes require for `~/.ssh` and `~/.ssh/authorized_keys`?',
              options: ['777 ndi 777', '700 pa `.ssh` ndi 600 pa `authorized_keys`', '644 ndi 755'],
              optionsEn: ['777 and 777', '0700 on `~/.ssh` and 0600 on `authorized_keys`', '644 and 755'],
              correctIndex: 1,
              explanation: 'Only the owner may read/write private SSH config files (`0700` dir, `0600` keys).',
              explanationEn: 'OpenSSH ignores keys if group/world write or read access is exposed improperly.'
            }
          ],
          assessment: {
            title: 'Bastion & SSH Hardening Check',
            titleEn: 'Zero-Trust SSH Operations Plan',
            prompt: 'Fotokozani momwe Ed25519 keys, `PasswordAuthentication no`, `sshd -t`, ndi `ssh -L` zimagwirira ntchito limodzi.',
            promptEn: 'Outline the safe rollout procedure for disabling SSH passwords and tunneling admin DB access.',
            passingCriteria: ['Keep fallback terminal open during reload', 'Check sshd -t syntax', 'Tunnel DB via -L instead of public port'],
            passingCriteriaEn: ['Second-session verification before reload', 'sshd -t syntax validation', 'Local tunnel DB access']
          },
          furtherReading: ['OpenSSH Manual: sshd_config(5) & ssh(1)'],
          references: [{ label: 'OpenSSH sshd_config Docs', url: 'https://man.openbsd.org/sshd_config', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'linux-mod-7-perf-triage',
      tier: 'Professional',
      title: 'Gawo 7: Kernel Performance Engineering & Incident Diagnostics (USE Method)',
      titleEn: 'Module 7: Kernel Performance Engineering & Incident Diagnostics (USE Method)',
      summary: 'Brendan Gregg USE Method (Utilization, Saturation, Errors): uptime, vmstat, iostat, free -m, strace & perf.',
      summaryEn: 'Triage slow servers scientifically in 60 seconds using the USE Method (`uptime`, `vmstat`, `iostat`, `free -m`, `strace`, `perf`).',
      lessons: [
        createLesson({
          slug: 'linux-perf-triage-strace-vmstat-perf',
          title: '60-Second Incident Triage: `vmstat`, `iostat`, `free -m`, `strace` & `perf` (USE Method)',
          titleEn: '60-Second Incident Triage: `vmstat`, `iostat`, `free -m`, `strace` & `perf` (USE Method)',
          level: 'Professional',
          duration: '36 min',
          sandboxType: 'javascript',
          introduction:
            'Pamene makasitomala akuimba foni kuti "System ikuyenda pang’onopang’ono kwambiri!", musamangozimitsa ndi kuyatsa server! Akatswiri amagwiritsa ntchito **USE Method** ya Brendan Gregg (Utilization, Saturation, Errors) pogwiritsa ntchito `uptime`, `vmstat 1`, `iostat -xz 1`, `free -m`, `strace`, ndi `perf` kupeza chomwe chili chotsekereza masekondi 60 okha.',
          introEn:
            'When production stalls, blind reboots destroy evidence. Staff SREs isolate CPU saturation, Page Cache vs real memory pressure (`available` in `free -m`), NVMe/SSD queue bottlenecks (`iostat -xz`), blocked syscalls (`strace`), and hot CPU callstacks (`perf`) in 60 seconds using Brendan Gregg’s USE Method.',
          objectives: [
            'Kudziwa kusiyana kwa `free` vs `available` RAM mu `free -m` (Page Cache si memory leak!).',
            'Kuwerenga `vmstat 1` (`r` run-queue vs CPU cores, `si/so` swap thrashing, `wa` I/O wait).',
            'Kugwiritsa ntchito `iostat -xz 1` (`%util`, `await`, `aqu-sz`) ndi `strace -c -p <PID>`.'
          ],
          objectivesEn: [
            'Interpret `free -m` accurately (`available` = free + reclaimable Page Cache; Linux loves caching files!).',
            'Spot CPU saturation (`r > cores`) and swap thrashing (`si/so > 0`) via `vmstat 1`.',
            'Isolate slow disks via `iostat -xz 1` and trace hanging processes with `strace -f -p <PID>`.'
          ],
          prerequisites: ['Kernel Syscalls, systemd & Linux Networking'],
          explanationSections: [
            {
              heading: 'Chifukwa Chake `free` RAM Imakhala Yochepa Pa Linux (`buff/cache` vs `available`)',
              headingEn: 'Linux Ate My RAM?! Understanding Page Cache & `available` Memory',
              body: 'Ophunzira ambiri amachita mantha akaona `free: 120MB` pa 16GB server! Koma Linux imagwiritsa ntchito RAM yopanda ntchito kusunga files mu **Page Cache** kuti reads zithamange—ikafunika pa app yanu, Kernel imabweza masekondi ake. Nambala yeniyeni yofunika kuyang’ana ndi **`available`**!',
              bodyEn:
                'Linux aggressively uses idle RAM as disk Page Cache to speed I/O, instantly reclaiming it whenever applications allocate memory. Always read the **`available`** column—not `free`—to assess true RAM headroom.'
            },
            {
              heading: '`vmstat 1`, `iostat -xz 1` & `strace` Debugging Rules',
              headingEn: 'Reading `vmstat 1`, `iostat -xz 1` & Cautions Around `strace`',
              body: 'Mu `vmstat 1`, ngati `r` (runnable tasks) ili yayikulu kuposa CPU cores nthawi zonse, **CPU ndi saturated**; ngati `si/so` (swap in/out) ikuposa zero, **RAM yatha ndi thrashing yayamba**! Kumbukirani kuti `strace` imachedwetsa process kwambiri (10x+) — gwiritsani ntchito mwachidule kapena gwiritsani ntchito eBPF/`perf` pa high-traffic nodes.',
              bodyEn:
                'Watch `r > CPU_cores` (CPU saturation) and sustained `si/so > 0` (swap thrashing) in `vmstat 1`. For syscall forensics, remember `strace` pauses the target thread per syscall (huge overhead under heavy QPS); prefer `perf top` or eBPF tools on hot production paths.'
            }
          ],
          terminology: [
            { term: 'USE Method', english: 'Utilization, Saturation, Errors', chichewa: 'Njira yoyendera hardware iliyonse (CPU, RAM, Disk, Network) kupeza vuto mwadongosolo.' },
            { term: 'Page Cache', english: 'Kernel File System RAM Cache', chichewa: 'RAM yomwe Linux imasungiramo ma files oti abwererenso msanga (imamasulidwa ngati app ikufuna RAM).' }
          ],
          syntaxNotes: 'uptime && free -m && vmstat 1 5 && iostat -xz 1 3 && ss -s',
          syntaxNotesEn: 'Check `available` in `free -m`, `r`/`wa`/`si`/`so` in `vmstat 1`, and `%util`/`await` in `iostat -xz 1`.',
          codeExample: `// Interactive 60-Second Linux USE Triage Analyzer
function analyzeTriageSnapshot(s) {
  const findings = [];
  if (s.load1m > s.cpuCores * 1.5 && s.vmstatR > s.cpuCores) {
    findings.push("CPU SATURATION: Run-queue (" + s.vmstatR + ") exceeds " + s.cpuCores + " cores!");
  }
  if (s.swapInOutPerSec > 0) {
    findings.push("MEMORY THRASHING: Active swap si/so (" + s.swapInOutPerSec + " KB/s)!");
  }
  const availPct = Math.round((s.memAvailableMb / s.memTotalMb) * 100);
  if (availPct < 10) {
    findings.push("CRITICAL LOW AVAILABLE RAM: Only " + availPct + "% available (risk of OOM Killer)");
  } else {
    findings.push("RAM OK: " + availPct + "% available (Page Cache is healthy & reclaimable)");
  }
  if (s.diskAwaitMs > 25) {
    findings.push("DISK BOTTLENECK: iostat await=" + s.diskAwaitMs + "ms (check slow queries or failing NVMe)");
  }
  return findings;
}

console.log(analyzeTriageSnapshot({
  cpuCores: 4,
  load1m: 9.2,
  vmstatR: 8,
  memTotalMb: 16384,
  memAvailableMb: 6400,
  swapInOutPerSec: 0,
  diskAwaitMs: 42
}));`,
          lineByLine: [
            { line: 's.memAvailableMb / s.memTotalMb', meaning: 'Ikuwerengera `available` memory (osati `free` memory yokha chifukwa cha Page Cache).', meaningEn: 'Evaluates true `available` RAM rather than misleadingly low `free` cache numbers.' }
          ],
          expectedOutput: `["CPU SATURATION: Run-queue (8) exceeds 4 cores!","RAM OK: 39% available (Page Cache is healthy & reclaimable)","DISK BOTTLENECK: iostat await=42ms (check slow queries or failing NVMe)"]`,
          practicalDemo: {
            scenarioTitle: '60-Second Production Triage Checklist',
            scenarioTitleEn: 'Netflix / Brendan Gregg 10-Command Linux Triage Sequence',
            steps: ['Yendetsani commands zisanu ndi zisanu izi mkati mwa 60 seconds pa outage iliyonse.'],
            stepsEn: ['Run these 10 rapid triage commands in sequence on any sluggish Linux box.'],
            code: `const triageChecklist = [
  "1. uptime                # Load averages (1m, 5m, 15m)",
  "2. dmesg -T | tail       # Kernel errors & OOM killer kills",
  "3. vmstat 1              # Run-queue 'r', swap 'si/so', CPU us/sy/wa",
  "4. mpstat -P ALL 1       # Single-threaded bottleneck check (1 core 100%?)",
  "5. pidstat 1             # Top CPU/memory offending process",
  "6. iostat -xz 1          # Disk latency await & %util saturation",
  "7. free -m               # True 'available' RAM vs buff/cache",
  "8. ss -s                 # Socket states & TIME_WAIT summary"
];
console.log(triageChecklist.join("\\n"));`
          },
          commonMistakes: ['Kugwiritsa ntchito `strace -f -p <PID>` pa production payment proxy yomwe ikulandira 5,000 req/s (imatha kuyimitsa traffic yonse!).'],
          commonMistakesEn: ['Attaching `strace` to a live high-QPS production proxy (its ptrace traps multiply latency by 10–100x) instead of `perf` or eBPF.'],
          troubleshooting: [
            {
              symptom: 'Overall CPU is 25% on a 4-core VM, yet API responses take 4 seconds',
              symptomEn: 'Low aggregate CPU % while Node/Python API crawls',
              cause: 'Single-threaded app (kapena lock) ikudya 100% ya **1 core** (`25% = 1/4 cores`)!',
              causeEn: 'A single-threaded process pegged 1 core at 100% (appearing as only 25% total across 4 vCPUs).',
              fix: 'Gwiritsani ntchito `mpstat -P ALL 1` kuona core imodzi yomwe ili pa 100% `%usr`.',
              fixEn: 'Inspect per-core load via `mpstat -P ALL 1` or `htop` (`1` key) and scale workers across cores.'
            }
          ],
          exercises: [
            {
              prompt: 'Pa 8GB server yokhala ndi `used: 1.5GB`, `buff/cache: 6.1GB`, `free: 400MB`, `available: 6.3GB` — kodi serveryi ikutha RAM?',
              promptEn: 'On an 8GB host reporting `used: 1.5GB, buff/cache: 6.1GB, free: 400MB, available: 6.3GB`, is RAM nearly exhausted?',
              solution: `console.log("NO! 6.3GB (~78%) is AVAILABLE because the 6.1GB Linux Page Cache frees instantaneously on demand.");`
            }
          ],
          quiz: [
            {
              question: 'Mkati mwa `free -m`, ndi column iti yomwe ikusonyeza kuchuluka kwa RAM yomwe ilipo kuti mapulogalamu atsopano agwiritse ntchito?',
              questionEn: 'In `free -m`, which column shows how much RAM is genuinely usable by applications without swapping?',
              options: ['free', 'available', 'shared'],
              optionsEn: ['free', 'available', 'shared'],
              correctIndex: 1,
              explanation: '`available` counts both unallocated RAM and instantly reclaimable Page Cache.',
              explanationEn: '`available` accurately reflects usable headroom including reclaimable buffers and Page Cache.'
            }
          ],
          assessment: {
            title: 'Production Outage Root Cause Report',
            titleEn: 'USE Method Diagnostics Lab',
            prompt: 'Fotokozani momwe mungasiyanitsire CPU saturation vs Swap thrashing vs Single-Core Event Loop blocking.',
            promptEn: 'Distinguish CPU saturation, swap thrashing, and single-core saturation using `vmstat` and `mpstat`.',
            passingCriteria: ['r > cores check', 'si/so swap check', 'mpstat -P ALL per-core check'],
            passingCriteriaEn: ['Uses vmstat r & si/so', 'Checks mpstat -P ALL', 'Reads available column in free -m']
          },
          furtherReading: ['Brendan Gregg: Linux Performance Analysis in 60 Seconds'],
          references: [{ label: 'Brendan Gregg Linux Perf Blog', url: 'https://www.brendangregg.com/linuxperf.html', type: 'Technical Reference' }]
        })
      ]
    }
  ]
}
