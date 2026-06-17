"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotCyberPunkBoss = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    CyberPunkDefine_1 = require("../../../../Module/Activity/ActivityContent/CyberPunk/CyberPunkDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotCyberPunkBoss extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnCyberPunkItemUnLock, EventDefine_1.EEventName
            .RefreshCommonActivityRedDot
        ]
    }
    OnGetParentName() {
        return "CommonActivityPage"
    }
    IsMultiple() {
        return !0
    }
    IsAllEventParamAsUId() {
        return !1
    }
    OnCheck() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        return !!e && !!e.IsFunctionUnlocked(CyberPunkDefine_1.ADAMSMASHER_FUNCTION_ID) && !LocalStorage_1
            .LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .CyberPunkBossEntranceFirstClicked, !1)
    }
}
exports.RedDotCyberPunkBoss = RedDotCyberPunkBoss;
//# sourceMappingURL=RedDotCyberPunkBoss.js.map
