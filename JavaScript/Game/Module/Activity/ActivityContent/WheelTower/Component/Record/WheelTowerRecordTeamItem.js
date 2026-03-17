"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecordTeamItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerRecordTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.MQg = 0, this.EQg = 0, this.OnToggleClickCallback = t => {}, this.N8e = () => {
            this.OnToggleClickCallback(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, e, i) {
        i += 1;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "WheelTower_Team_Name", i), this.MQg = Math.floor(i / 10), this.EQg = Math.floor(i % 10), 0 === this.MQg ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_Team_Number", this.MQg, this.EQg) : this.GetText(1)?.SetText(`<color=#ffffff>${this.MQg}${this.EQg}</color>`), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "WheelTower_Team_Score", t)
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t)
    }
    OnSelected(t) {
        this.GetText(1)?.SetText("" + this.MQg + this.EQg), this.SetToggleState(!0)
    }
    OnDeselected(t) {
        0 === this.MQg ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_Team_Number", this.MQg, this.EQg) : this.GetText(1)?.SetText(`<color=#ffffff>${this.MQg}${this.EQg}</color>`), this.SetToggleState(!1)
    }
}
exports.WheelTowerRecordTeamItem = WheelTowerRecordTeamItem;
//# sourceMappingURL=WheelTowerRecordTeamItem.js.map