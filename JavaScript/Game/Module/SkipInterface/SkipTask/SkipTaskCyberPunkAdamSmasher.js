"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskCyberPunkAdamSmasher = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    CyberPunkDefine_1 = require("../../Activity/ActivityContent/CyberPunk/CyberPunkDefine"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    SkipTask_1 = require("./SkipTask"),
    BOSS_ENTRANCE_ID = 5;
class SkipTaskCyberPunkAdamSmasher extends SkipTask_1.SkipTask {
    OnRun() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        e && ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(BOSS_ENTRANCE_ID) && (
            e.IsFunctionUnlocked(BOSS_ENTRANCE_ID) ? ControllerHolder_1.ControllerHolder
            .InstanceDungeonEntranceController.EnterEntrance(CyberPunkDefine_1.ADAM_SMASHER_ENTRANCE_ID) :
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "AdamChallengeBlockTip")), this.Finish()
    }
}
exports.SkipTaskCyberPunkAdamSmasher = SkipTaskCyberPunkAdamSmasher;
//# sourceMappingURL=SkipTaskCyberPunkAdamSmasher.js.map
