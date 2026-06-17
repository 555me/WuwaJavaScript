"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchStageStartTask = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchDailyTaskBase_1 = require("./FloroRanchDailyTaskBase");
class FloroRanchStageStartTask extends FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase {
    constructor(e) {
        super(), this.Ymu = void 0, this.Ymu = e
    }
    OnExecute() {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnStageStart(this.Ymu), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnFloroRanchStageStartTaskBeforeFinish, !1), UiManager_1.UiManager
            .OpenView("FloroRanchPhaseTargetView", {
                StageStartData: this.Ymu,
                CloseCallback: async () => {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnFloroRanchStageStartTaskBeforeFinish, !0), await ControllerHolder_1
                        .ControllerHolder.GuideController.WaitForCurrentTutorialFinish(), this
                        .Complete()
                }
            })
    }
}
exports.FloroRanchStageStartTask = FloroRanchStageStartTask;
//# sourceMappingURL=FloroRanchStageStartTask.js.map
