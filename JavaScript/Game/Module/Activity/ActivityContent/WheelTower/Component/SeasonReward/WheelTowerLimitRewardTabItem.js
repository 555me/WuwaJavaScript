"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerLimitRewardTabItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class WheelTowerLimitRewardTabItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.auf = -1, this.Erf = void 0, this.kqe = () => {
            this.Erf?.(this.auf, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        const e = this.GetExtendToggle(0);
        e.CanExecuteChange.Bind(() => 1 !== e.ToggleState), ModelManager_1.ModelManager.WheelTowerModel
            ?.ActivityData.RecordReadReward()
    }
    Refresh(e) {
        var e = 1 === (this.auf = e),
            t = e ? "WheelBattleMode_Endless" : "WheelBattleMode_Normal",
            t = (this.GetText(2)
                ?.ShowTextNew(t), ModelManager_1.ModelManager.WheelTowerModel.ActivityData),
            e = e ? 2 : 1,
            i = t.GetTotalRewardProgress(e),
            s = t.GetCurrentRewardProgress(e),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "WheelBattleMode_Progress", s, i), t
                .HasAnyRewardCanReceive(e));
        this.GetItem(1)
            ?.SetUIActive(s)
    }
    SetToggleClickCallback(e) {
        this.Erf = e
    }
    SetToggleStateForce(e, t) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, t)
    }
    OnDeselected(e) {
        this.SetToggleStateForce(!1, !1)
    }
}
exports.WheelTowerLimitRewardTabItem = WheelTowerLimitRewardTabItem;
//# sourceMappingURL=WheelTowerLimitRewardTabItem.js.map
