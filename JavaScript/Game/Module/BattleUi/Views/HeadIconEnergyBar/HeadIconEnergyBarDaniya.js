"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HeadIconEnergyBarDaniya = void 0;
const UE = require("ue"),
    HeadIconEnergyBarBase_1 = require("./HeadIconEnergyBarBase"),
    SHOW_LIGHT_VALUE = .5;
class HeadIconEnergyBarDaniya extends HeadIconEnergyBarBase_1.HeadIconEnergyBarBase {
    constructor() {
        super(...arguments), this._ii = 0, this.x0C = (s, e) => {
            this._ii = e ? 0 : 1, this.GetItem(0)
                .SetUIActive(e), this.GetItem(5)
                .SetUIActive(!e), this.Gdl(!0)
        }, this.ppC = !0, this.R0C = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UISprite]
        ]
    }
    OnStart() {
        super.OnStart(), this.ListenForTagAddOrRemoveChanged(-667955792, this.x0C);
        var s = this.TagComponent?.HasTag(-667955792) ?? !1;
        this.x0C(0, s)
    }
    OnBeforeShow() {
        super.OnBeforeShow(), this.Gdl(!0)
    }
    OnBarPercentChanged() {
        this.Gdl()
    }
    Gdl(s = !1) {
        var e = this.ppC ? this.PercentMachine.GetTargetPercent() : this.PercentMachine.GetCurPercent(),
            t = 0 === this._ii ? 2 : 7,
            t = (this.GetSprite(t)
                .SetFillAmount(e), e > SHOW_LIGHT_VALUE);
        this.R0C === t && !s || (this.R0C = t, s = 0 === this._ii ? 3 : 8, this.GetItem(s)
            .SetUIActive(t)), t && (s = 0 === this._ii ? 4 : 9, this.GetSprite(s)
            .SetFillAmount(e))
    }
}
exports.HeadIconEnergyBarDaniya = HeadIconEnergyBarDaniya;
//# sourceMappingURL=HeadIconEnergyBarDaniya.js.map
