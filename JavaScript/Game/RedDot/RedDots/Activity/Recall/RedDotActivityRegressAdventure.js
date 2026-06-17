"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotActivityRegressAdventure = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotActivityRegressAdventure extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.RecallActivityInfoUpdate]
    }
    OnCheck(e) {
        var t = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData?.CheckAdventureRedDot(),
            r = ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController
            ?.ActivityData;
        return r ? t || r.IsAdventureEntranceRedDot() : t
    }
}
exports.RedDotActivityRegressAdventure = RedDotActivityRegressAdventure;
//# sourceMappingURL=RedDotActivityRegressAdventure.js.map
