"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchStageFailState = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchController_1 = require("../../FloroRanchController"),
    FloroRanchStateBase_1 = require("../FloroRanchStateBase");
class FloroRanchStageFailState extends FloroRanchStateBase_1.FloroRanchStateBase {
    OnEnter() {
        var e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(),
            a = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId;
        FloroRanchController_1.FloroRanchController.SendFloroRanchSettleDataRequest(e.Id, a, e => {
            e?.yQu ? ModelManager_1.ModelManager.FloroRanchGamePlayModel.OpenAndRecordView("FloroRanchDungeonFailSettleView", e) : ModelManager_1.ModelManager.FloroRanchGamePlayModel.ExitGame(!0)
        })
    }
}
exports.FloroRanchStageFailState = FloroRanchStageFailState;
//# sourceMappingURL=FloroRanchStageFailState.js.map