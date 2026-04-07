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
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.InitTweenAnim(2), this.InitTweenAnim(3), this.InitTweenAnim(4), this.InitTweenAnim(5), this.GetItem(0).SetUIActive(1 === this._ii), this.GetItem(1).SetUIActive(2 === this._ii)
    }
    SetState(e) {
        var t, i, s;
        this._ii !== e && (t = 1 === this._ii, i = 2 === this._ii, s = 1 === (this._ii = e), e = 2 === e, t ? (this.StopTweenAnim(4), this.PlayTweenAnim(5)) : i && (this.StopTweenAnim(2), this.PlayTweenAnim(3)), s ? (this.GetItem(0).SetUIActive(!0), this.StopTweenAnim(5), this.PlayTweenAnim(4)) : e && (this.GetItem(1).SetUIActive(!0), this.StopTweenAnim(3), this.PlayTweenAnim(2)))
    }
    OnBeforeDestroy() {
        this.ClearAllTweenAnim(), super.OnBeforeDestroy()
    }
    InitTweenAnim(e) {
        this.TweenAnimPlayer || (this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer), this.TweenAnimPlayer.InitTweenAnim(e, this.GetItem(e))
    }
    PlayTweenAnim(e) {
        this.TweenAnimPlayer?.PlayTweenAnim(e)
    }
    StopTweenAnim(e) {
        this.TweenAnimPlayer?.StopTweenAnim(e)
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear()
    }
}
exports.SpecialEnergyBarFeiXueStampItem = SpecialEnergyBarFeiXueStampItem;
//# sourceMappingURL=SpecialEnergyBarFeiXueStampItem.js.map