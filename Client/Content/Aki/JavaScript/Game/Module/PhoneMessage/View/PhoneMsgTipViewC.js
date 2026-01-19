"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgTipViewC = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    CLOSE_TIME = 4e3;
class PhoneMsgTipViewC extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Fsf = void 0, this.j3 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.Fsf = this.OpenParam, void 0 === this.Fsf && Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[PhoneMsgTipViewC] MsgData is undefined")
    }
    OnAfterShow() {
        this.j3 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.j3 = void 0, this.uMf()
        }, CLOSE_TIME)
    }
    uMf() {
        UiManager_1.UiManager.CloseAndOpenView("PhoneMsgTipViewC", "PhoneMsgPanelViewSmall", this.Fsf)
    }
    cMf() {
        this.j3 && (TimerSystem_1.GameplayTimerSystem.Remove(this.j3), this.j3 = void 0)
    }
    OnBeforeDestroy() {
        this.j3 && (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[PhoneMsgTipViewC] Timer is not released"), this.cMf())
    }
}
exports.PhoneMsgTipViewC = PhoneMsgTipViewC;
//# sourceMappingURL=PhoneMsgTipViewC.js.map