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
        super(...arguments), this.dlf = void 0, this.j3 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.dlf = this.OpenParam, void 0 === this.dlf && Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[PhoneMsgTipViewC] MsgData is undefined")
    }
    OnAfterShow() {
        this.j3 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.j3 = void 0, this.cTf()
        }, CLOSE_TIME)
    }
    cTf() {
        UiManager_1.UiManager.CloseAndOpenView("PhoneMsgTipViewC", "PhoneMsgPanelViewSmall", this.dlf)
    }
    dTf() {
        this.j3 && (TimerSystem_1.GameplayTimerSystem.Remove(this.j3), this.j3 = void 0)
    }
    OnBeforeDestroy() {
        this.j3 && (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[PhoneMsgTipViewC] Timer is not released"), this.dTf())
    }
}
exports.PhoneMsgTipViewC = PhoneMsgTipViewC;
//# sourceMappingURL=PhoneMsgTipViewC.js.map