"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.roleStateInPhantomArenaMainViewTabView = exports.phantomArenaChildViewCreateInfo = void 0;
const PhantomArenaChallengeDetailTabView_1 = require("./Prepare/ChallengeDetail/PhantomArenaChallengeDetailTabView"),
    PhantomArenaChallengeDetailTabViewNew_1 = require(
    "./Prepare/ChallengeDetail/PhantomArenaChallengeDetailTabViewNew"),
    PhantomArenaDeckBuilderTabView_1 = require("./Prepare/DeckBuilder/PhantomArenaDeckBuilderTabView"),
    PhantomArenaDeckOverviewTabView_1 = require("./Prepare/DeckBuilder/PhantomArenaDeckOverviewTabView"),
    PhantomArenaNewDeckBuilderTabView_1 = require("./Prepare/DeckBuilder/PhantomArenaNewDeckBuilderTabView"),
    PhantomArenaEntranceGymTabView_1 = require("./Prepare/Entrance/PhantomArenaEntranceGymTabView"),
    PhantomArenaEntranceRepeatTabView_1 = require("./Prepare/Entrance/PhantomArenaEntranceRepeatTabView"),
    PhantomArenaRoleSelectTabView_1 = require("./Prepare/RoleSelect/PhantomArenaRoleSelectTabView");
exports.phantomArenaChildViewCreateInfo = {
    PhantomArenaRoleSelectTabView: [PhantomArenaRoleSelectTabView_1.PhantomArenaRoleSelectTabView,
        "UiItem_OutsideSelectRole"
    ],
    PhantomArenaChallengeDetailTabView: [PhantomArenaChallengeDetailTabView_1.PhantomArenaChallengeDetailTabView,
        "UiItem_OutsideBattleDetail"
    ],
    PhantomArenaChallengeDetailTabViewNew: [PhantomArenaChallengeDetailTabViewNew_1
        .PhantomArenaChallengeDetailTabViewNew, "UiItem_OutsideBattleDetailNew"
    ],
    PhantomArenaDeckOverviewTabView: [PhantomArenaDeckOverviewTabView_1.PhantomArenaDeckOverviewTabView,
        "UiItem_DeckManagement"
    ],
    PhantomArenaDeckBuilderTabView: [PhantomArenaDeckBuilderTabView_1.PhantomArenaDeckBuilderTabView,
        "UiItem_CardManagement"
    ],
    PhantomArenaNewDeckBuilderTabView: [PhantomArenaNewDeckBuilderTabView_1.PhantomArenaNewDeckBuilderTabView,
        "UiItem_CardManagementNew"
    ],
    PhantomArenaEntranceRepeatTabView: [PhantomArenaEntranceRepeatTabView_1.PhantomArenaEntranceRepeatTabView,
        "UiItem_SoundRemnantArenaRepeat"
    ],
    PhantomArenaEntranceGymTabView: [PhantomArenaEntranceGymTabView_1.PhantomArenaEntranceGymTabView,
        "UiItem_SoundRemnantArenaLevel"
    ]
}, exports.roleStateInPhantomArenaMainViewTabView = {
    PhantomArenaRoleSelectTabView: !0,
    PhantomArenaChallengeDetailTabView: !0,
    PhantomArenaDeckOverviewTabView: !1,
    PhantomArenaDeckBuilderTabView: !1
};
//# sourceMappingURL=PhantomArenaViewManager.js.map
