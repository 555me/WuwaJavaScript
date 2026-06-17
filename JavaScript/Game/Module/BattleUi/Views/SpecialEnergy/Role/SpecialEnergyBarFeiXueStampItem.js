"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarFeiXueStampItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    BattleUiTweenAnimPlayer_1 = require("../../BattleUiTweenAnimPlayer");
class SpecialEnergyBarFeiXueStampItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.TweenAnimPlayer = void 0, this._ii = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.InitTweenAnim(2), this.InitTweenAnim(3), this.InitTweenAnim(4), this.InitTweenAnim(5), this
            .InitTweenAnim(6), this.InitTweenAnim(7), this.GetItem(0)
            .SetUIActive(1 === this._ii), this.GetItem(1)
            .SetUIActive(2 === this._ii)
    }
    SetState(t, i) {
        var e, s, h;
        this._ii !== t && (e = 1 === this._ii, s = 2 === this._ii, this._ii = t, t = 1 === this._ii, h = 2 ===
            this._ii, t ? (this.GetItem(0)
                .SetUIActive(!0), this.StopTweenAnim(5), this.PlayTweenAnim(4), s && (this.StopTweenAnim(2),
                    this.StopTweenAnim(6), this.PlayTweenAnim(7))) : h ? (this.GetItem(1)
                .SetUIActive(!0), this.StopTweenAnim(3), this.StopTweenAnim(7), i ? this.PlayTweenAnim(6) :
                this.PlayTweenAnim(2), e && this.PlayTweenAnim(5)) : s ? (this.StopTweenAnim(2), this
                .StopTweenAnim(6), this.PlayTweenAnim(3)) : (this.StopTweenAnim(4), this.PlayTweenAnim(5)))
    }
    OnBeforeDestroy() {
        this.ClearAllTweenAnim(), super.OnBeforeDestroy()
    }
    InitTweenAnim(t) {
        this.TweenAnimPlayer || (this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer),
            this.TweenAnimPlayer.InitTweenAnim(t, this.GetItem(t))
    }
    PlayTweenAnim(t) {
        this.TweenAnimPlayer?.PlayTweenAnim(t)
    }
    StopTweenAnim(t) {
        this.TweenAnimPlayer?.StopTweenAnim(t)
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear()
    }
}
exports.SpecialEnergyBarFeiXueStampItem = SpecialEnergyBarFeiXueStampItem;
//# sourceMappingURL=SpecialEnergyBarFeiXueStampItem.js.map
