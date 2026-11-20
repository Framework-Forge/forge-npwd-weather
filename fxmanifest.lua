fx_version 'cerulean'
game 'gta5'

name 'forge-npwd-weather'
author 'ForgeBox - PierreMoraes'
description 'Weather Forecast App for Forge NPWD Phone'
version '2.0.2'

shared_scripts {
    '@pr_bridge/init.lua',
    '@forge-npwd/compat/app.lua'
}

-- Legacy dependency names; export routing remains inside forge-npwd.
provide 'npwd-forge-weather'
provide 'npwd_forge_weather'

client_script 'client/main.lua'
server_script 'server/main.lua'

ui_page 'web/dist/index.html'

files {
    'web/dist/index.html',
    'web/dist/**/*',
    'images/**/*',
}

escrow_ignore {
    '**'
}

use_experimental_fxv2_oal 'yes'
lua54 'yes'

dependencies {
    'pr_bridge',
    'forge-npwd'
}

server_script 'server/version.lua'
