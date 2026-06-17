"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabMachineMissionPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class DollGrabMachineMissionPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.kU0 = void 0, this.qU0 = void 0, this.GU0 = (e, t) => {
            this.qU0?.SetText("剩余奖品数量：" + e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    OnBeforeCreate() {
        this.RootItem?.SetUIActive(!1), this.kU0 = this.GetText(1), this.kU0?.SetText("娃娃机玩法"), this.qU0 = this
            .GetText(2), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll, this
                .GU0)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll, this.GU0) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll, this.GU0)
    }
    SetLeaveDollCount(e) {
        this.RootItem?.SetUIActive(!0), this.qU0?.SetText("剩余奖品数量：" + e)
    }
}
exports.DollGrabMachineMissionPanel = DollGrabMachineMissionPanel;
//# sourceMappingURL=DollGrabMachineMissionPanel.js.map
