# SimpleMinerTycoon 작업 환경 준비
# 새 PC에서 본사 레포(hq)를 받은 뒤 이 폴더에서 한 번 실행한다. 다시 실행하면 모든 레포를 최신으로 받는다.
#   powershell -ExecutionPolicy Bypass -File setup.ps1
# 필요: git, GitHub CLI(gh) 로그인(gh auth login), SimpleMinerTycoon 조직 접근 권한

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$departmentRepos = @('dev', 'design', 'security')

gh auth status | Out-Null

# 1) 본사 레포 최신화
git -C $root pull --ff-only

# 2) 부서 레포를 departments\ 아래에 받거나 최신화 (departments\는 hq에 커밋하지 않는다)
$departments = Join-Path $root 'departments'
New-Item -ItemType Directory -Force $departments | Out-Null
foreach ($repo in $departmentRepos) {
    $dir = Join-Path $departments $repo
    if (Test-Path (Join-Path $dir '.git')) {
        git -C $dir pull --ff-only
    } else {
        gh repo clone "SimpleMinerTycoon/$repo" $dir
    }
}

# 3) 커밋 작성자: 로그인한 GitHub 계정과 noreply 이메일 (각 레포의 로컬 설정이라 clone으로는 따라오지 않는다)
$login = gh api user --jq .login
$userId = gh api user --jq .id
$allRepos = @($root) + ($departmentRepos | ForEach-Object { Join-Path $departments $_ })
foreach ($dir in $allRepos) {
    git -C $dir config user.name $login
    git -C $dir config user.email "$userId+$login@users.noreply.github.com"
    git -C $dir config core.quotepath false
}

Write-Host ''
Write-Host '준비 완료: hq + departments\dev, design, security'
Write-Host '다음: docs\HANDOFF.md 의 1장 5~8단계(Studio, Claude Code MCP, 메모리, 노션)를 확인하세요.'
