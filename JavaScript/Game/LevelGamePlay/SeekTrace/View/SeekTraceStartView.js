"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SeekTraceStartView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    SeekTraceClawItem_1 = require("./SeekTraceClawItem"),
    DELAY_TIME = 2e3;
class SeekTraceStartView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Oid = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Oid = new SeekTraceClawItem_1.SeekTraceClawItem, await this.Oid.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner())
    }
    OnStart() {
        TimerSystem_1.TimerSystem.Delay(() => {
            UiManager_1.UiManager.OpenView("SeekTraceView"), this.CloseMe()
        }, DELAY_TIME)
    }
}
exports.SeekTraceStartView = SeekTraceStartView;
//# sourceMappingURL=SeekTraceStartView.js.map
