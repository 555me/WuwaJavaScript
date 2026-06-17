"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsTabMainTabItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    CommonTabItemBase_1 = require("../../Common/TabComponent/TabItem/CommonTabItemBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    SurvivorsRogueUiDefine_1 = require("../SurvivorsRogueUiDefine");
class SurvivorsTabMainTabItem extends CommonTabItemBase_1.CommonTabItemBase {
    constructor() {
        super(...arguments), this.NFd = 0, this.VFd = -1, this.Bke = e => {
            if (1 === e) switch (this.NFd) {
                case 2:
                    this.SelectedCallBack?.(this.GridIndex);
                    break;
                case 0:
                    this.SetForceSwitch(0), ControllerHolder_1.ControllerHolder.ScrollingTipsController
                        .ShowTipsByTextId("SurvivorsCombat_WeaponNoUsed");
                    break;
                case 1:
                    this.SetForceSwitch(0), ControllerHolder_1.ControllerHolder.ScrollingTipsController
                        .ShowTipsByTextId("SurvivorsWeaponAttribute_WaveUnlockTips", this.VFd)
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Bke]
        ]
    }
    OnStart() {
        super.OnStart(), this.GetExtendToggle(1)
            .SetToggleState(0)
    }
    RefreshTabState(e) {
        this.NFd = e, this.GetItem(4)
            ?.SetUIActive(1 === e), this.GetItem(6)
            ?.SetUIActive(2 === e), this.GetItem(0)
            ?.SetUIActive(0 === e)
    }
    RefreshLevel(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), SurvivorsRogueUiDefine_1.SURVIVORS_LV_KEY, e)
    }
    RefreshUnlockWave(e) {
        this.VFd = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
            "SurvivorsWeaponAttribute_WaveUnlockButton", e)
    }
    SetTextById(e) {
        this.GetText(3)
            ?.ShowTextNew(e)
    }
    RefreshInfo(e, t) {
        this.RefreshLevel(t), this.SetTextureByPath(e, this.GetTexture(2))
    }
    OnUpdateTabIcon(e) {}
    OnSetToggleState(e, t) {
        this.GetExtendToggle(1)
            .SetToggleState(e, t)
    }
    GetTabToggle() {
        return this.GetExtendToggle(1)
    }
}
exports.SurvivorsTabMainTabItem = SurvivorsTabMainTabItem;
//# sourceMappingURL=SurvivorsTabMainTabItem.js.map
