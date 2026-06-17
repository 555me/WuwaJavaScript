"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchStageSuccessState = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchController_1 = require("../../FloroRanchController"),
    FloroRanchStateBase_1 = require("../FloroRanchStateBase");
class FloroRanchStageSuccessState extends FloroRanchStateBase_1.FloroRanchStateBase {
    OnEnter() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel,
            o = e.ActivityId,
            e = e.SubInstanceId;
        FloroRanchController_1.FloroRanchController.SendFloroRanchSettleDataRequest(o, e, e => {
            e?.yQu ? e.H4u.j1u ? ModelManager_1.ModelManager.FloroRanchGamePlayModel.OpenAndRecordView(
                    "FloroRanchDungeonEndlessSettleView", e) : ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.OpenAndRecordView("FloroRanchDungeonSuccessSettleView", e) :
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.ExitGame(!0)
        })
    }
}
exports.FloroRanchStageSuccessState = FloroRanchStageSuccessState;
//# sourceMappingURL=FloroRanchStageSuccessState.js.map
