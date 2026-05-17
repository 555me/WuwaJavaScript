"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackBuffItem = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../Core/Common/Time"),
    GlobalData_1 = require("../../../GlobalData"),
    BattleUiControl_1 = require("../BattleUiControl"),
    BuffItemBase_1 = require("./BuffItemBase"),
    ACTIVATE_FILL_TIME = 200;
class QuickHackBuffItem extends BuffItemBase_1.BuffItemBase {
    constructor(t) {
        super(), this.bst = void 0, this.Rzd = void 0, this.uQp = void 0, this.Bst = -0, this.cQp = 0;
        t = BattleUiControl_1.BattleUiControl.Pool.GetQuickHackBuffItem(t);
        this.CreateThenShowByActor(t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        this.Rzd = this.GetTexture(1), this.uQp = this.GetTexture(2)
    }
    Activate(t, i, s, e) {
        GlobalData_1.GlobalData.IsPlayInEditor && this.RootActor?.SetActorLabel("quickHackBuffItem_" + t.Id), this.bst = i, s ? (this.cQp = Time_1.Time.Now + ACTIVATE_FILL_TIME, this.Fst(0), this.uQp.SetChangeColor(!1, this.uQp.changeColor)) : (this.cQp = 0, s = i && 0 < i.Duration ? i.GetRemainDuration() / i.Duration : 1, this.Fst(s), this.uQp.SetChangeColor(!0, this.uQp.changeColor)), this.SetUiActive(!0), this.uQp.SetUIActive(!1), this.SetTextureByPath(t.Path, this.uQp, void 0, t => {
            t && this.uQp?.SetUIActive(!0)
        })
    }
    Tick(t) {
        0 < this.cQp ? this.dQp() : this.bst && 0 < this.bst.Duration && this.Fst(this.bst.GetRemainDuration() / this.bst.Duration)
    }
    dQp() {
        var t = Time_1.Time.Now,
            t = 1 - (this.cQp - t) / ACTIVATE_FILL_TIME;
        1 <= t ? (this.Fst(1), this.cQp = 0, this.uQp && this.uQp.SetChangeColor(!0, this.uQp.changeColor)) : this.Fst(t)
    }
    Fst(t) {
        t !== this.Bst && (this.Bst = t, this.Rzd?.SetFillAmount(t))
    }
    TickHiding(t) {
        return 0 < this.cQp ? (this.dQp(), !0) : (this.SetUiActive(!1), !1)
    }
    Deactivate() {
        this.SetUiActive(!1), this.cQp = 0
    }
    DeactivateWithCloseAnim() {}
    DestroyOverride() {
        return this.RootActor && BattleUiControl_1.BattleUiControl.Pool.RecycleQuickHackBuffItem(this.RootActor), !0
    }
}
exports.QuickHackBuffItem = QuickHackBuffItem;
//# sourceMappingURL=QuickHackBuffItem.js.map