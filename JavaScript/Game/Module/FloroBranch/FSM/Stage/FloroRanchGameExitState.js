"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchGameExitState = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BlackScreenController_1 = require("../../../BlackScreen/BlackScreenController"),
    FloroRanchEntityActionSystem_1 = require("../../Entity/FloroRanchEntityActionSystem"),
    FloroRanchController_1 = require("../../FloroRanchController"),
    FloroRanchStateBase_1 = require("../FloroRanchStateBase");
class FloroRanchGameExitState extends FloroRanchStateBase_1.FloroRanchStateBase {
    OnEnter() {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.NeedReStart ? BlackScreenController_1
            .BlackScreenController.AddBlackScreenAsync("Start", "FloroRanch Restart")
            .then(() => {
                this.$Oe()
            }) : this.$Oe()
    }
    $Oe() {
        const e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.ActivityId,
            r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            o = [...ModelManager_1.ModelManager.FloroRanchGamePlayModel.Races],
            a = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SkillId,
            n = ModelManager_1.ModelManager.FloroRanchGamePlayModel.NeedReStart,
            l = ModelManager_1.ModelManager.FloroRanchGamePlayModel.NeedSettle;
        UiManager_1.UiManager.CloseView("FloroRanchGamePlayView", () => {
            FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.Exit(), n ? (ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.GameEnd(), FloroRanchController_1
                .FloroRanchController.SendFloroRanchReStartRequest(e, r, o, a)
                .then(() => {
                    BlackScreenController_1.BlackScreenController.RemoveBlackScreen("Close",
                        "FloroRanch Restart")
                })) : l ? FloroRanchController_1.FloroRanchController.SendFloroRanchSettleRequest(e,
                r, !0, () => {}) : ModelManager_1.ModelManager.FloroRanchGamePlayModel.GameEnd()
        })
    }
}
exports.FloroRanchGameExitState = FloroRanchGameExitState;
//# sourceMappingURL=FloroRanchGameExitState.js.map
