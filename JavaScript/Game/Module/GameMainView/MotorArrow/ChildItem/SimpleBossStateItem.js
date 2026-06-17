"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SimpleBossStateItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    HpBufferStateMachine_1 = require("../../../BattleUi/Views/HeadState/HpBufferStateMachine");
class SimpleBossStateItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.DGg = void 0, this.nKu = void 0, this.aKu = void 0, this.yKd = void 0, this
            .UGg = 0, this.cnt = new HpBufferStateMachine_1.HpBufferStateMachine
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UISprite],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [14, UE.UISprite]
        ]
    }
    OnStart() {
        this.DGg = this.GetText(1), this.nKu = this.GetSprite(7), this.aKu = this.GetSprite(10), this.yKd = this
            .GetSprite(9), this.GetSprite(14)
            .SetUIActive(!1)
    }
    OnBeforeShow() {
        this.GetItem(11)
            .SetUIActive(!1), this.GetText(0)
            .SetUIActive(!1)
    }
    OnBeforeHide() {
        this.ist()
    }
    xGg(t) {
        t = t.CurHp / t.MaxHp;
        return 1 < t ? 1 : t
    }
    RefreshBossInfo(t) {
        this.UGg = t.Shield;
        t = this.xGg(t);
        this.cnt.TargetPercent = t, this.cnt.CurrentPercent = t
    }
    SetBossName(t) {
        this.DGg.ShowTextNew(t)
    }
    UpdateHeadStateInfo(t) {
        var i = this.xGg(t),
            i = (this.nKu.SetFillAmount(i), this.fst(i), 0 === this.UGg ? 0 : t.Shield / this.UGg);
        this.gst(1 < i ? 1 : i)
    }
    fst(t) {
        var i;
        t < this.cnt.TargetPercent && (i = this.cnt.IsOriginState(), this.cnt.GetHit(t, this.cnt
            .CurrentPercent), i && !this.cnt.IsOriginState() && this.ast(this.cnt.CurrentPercent), this
            .GetItem(8)
            .SetUIActive(!0))
    }
    ist() {
        this.GetItem(8)
            .SetUIActive(!1), this.cnt.Reset()
    }
    ast(t) {
        this.yKd?.SetFillAmount(t)
    }
    gst(t) {
        0 < t ? (this.aKu.SetFillAmount(t), this.aKu.SetUIActive(!0)) : this.aKu.SetUIActive(!1)
    }
    OnTick(t) {
        this.cnt.IsOriginState() || ((t = this.cnt.UpdatePercent(t)) < 0 ? this.ist() : t <= 1 && this.ast(t))
    }
}
exports.SimpleBossStateItem = SimpleBossStateItem;
//# sourceMappingURL=SimpleBossStateItem.js.map
