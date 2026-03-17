"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillDotIndicatorItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    BattleUiTweenAnimPlayer_1 = require("./BattleUiTweenAnimPlayer");
class SkillButtonDotIndicator extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Eah = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.SkipDestroyActor = !0, this.Est(1), this.Est(2), this.SetUiActive(!0), this.GetItem(0).SetUIActive(!1)
    }
    Est(t) {
        this.Eah || (this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer), this.Eah.InitTweenAnim(t, this.GetItem(t))
    }
    SetDotState(t, e = !1) {
        if (e) {
            const s = this.GetItem(0);
            s.SetUIActive(t), void s.SetAlpha(t ? 1 : 0)
        } else if (this.Eah) {
            const s = this.GetItem(0);
            var e = s.bIsUIActive && 1 === s.GetAlpha(),
                i = !s.bIsUIActive || 0 === s.GetAlpha();
            t && e || !t && i || (s.bIsUIActive || s.SetUIActive(!0), this.Eah.StopTweenAnim(t ? 2 : 1), this.Eah.PlayTweenAnim(t ? 1 : 2))
        }
    }
}
class BattleSkillDotIndicatorItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.uzu = [], this.dce = !1, this.HPt = 0, this.CreateByResourceIdAsync(this.m8g(), t)
    }
    m8g() {
        return "UiItem_LuhesSkillPoint"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "BattleSkillDotIndicatorItem Init");
        for (let t = 0; t <= 2; t++) {
            var e = this.GetItem(t),
                i = new SkillButtonDotIndicator;
            await i.CreateByActorAsync(e.GetOwner()), this.uzu.push(i)
        }
        this.SetUiActive(this.dce), this.SetCount(this.HPt, !0)
    }
    get IsComponentActive() {
        return this.dce
    }
    SetComponentActive(t) {
        this.dce !== t && this.SetUiActive(t), this.dce = t
    }
    SetCount(e, i = !1) {
        if ((this.HPt !== e || i) && (this.HPt = e, this.GetActive() || i))
            for (let t = 0; t < this.uzu.length; t++) this.uzu[t].SetDotState(t < e, i)
    }
    OnBeforeDestroy() {
        this.uzu.length = 0
    }
}
exports.BattleSkillDotIndicatorItem = BattleSkillDotIndicatorItem;
//# sourceMappingURL=BattleSkillDotIndicatorItem.js.map