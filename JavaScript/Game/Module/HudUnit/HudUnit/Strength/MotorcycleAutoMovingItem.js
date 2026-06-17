"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleAutoMovingItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    BattleUiTweenAnimPlayer_1 = require("../../../BattleUi/Views/BattleUiTweenAnimPlayer"),
    CLOSE_ANIM_TIME = 300;
class MotorcycleAutoMovingItem extends UiPanelBase_1.UiPanelBase {
        constructor() {
            super(...arguments), this.xii = void 0, this.r5f = -1, this.o5f = -1, this.Lti = !1, this.n5f = !1, this
                .s5f = !1, this.a5f = void 0, this.h5f = void 0, this.l5f = !1, this.TweenAnimPlayer =
                new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UISprite],
                [2, UE.UIItem],
                [3, UE.UISprite],
                [6, UE.UIItem],
                [4, UE.UIItem],
                [5, UE.UIItem]
            ]
        }
        OnStart() {
            this.InitTweenAnim(6), this.InitTweenAnim(4), this.InitTweenAnim(5), this.a5f = this.GetSprite(3), this
                .h5f = this.GetSprite(1)
        }
        OnBeforeDestroy() {
            this.Gii(), super.OnBeforeDestroy()
        }
        SetVisible(t) {
            this.Lti !== t && ((this.Lti = t) ? (this.SetActive(!0), this.StopTweenAnim(5), this.PlayTweenAnim(6)) :
                this.Wti())
        }
        Wti() {
            this.StopTweenAnim(6), this.PlayTweenAnim(5), this.Gii(), this.xii = TimerSystem_1.TimerSystem.Delay(
            () => {
                    this.xii = void 0, this.Lti || this.SetActive(!1)
                }, CLOSE_ANIM_TIME, MotorcycleAutoMovingItem.Xii)
        }
        Gii() {
            this.xii && (TimerSystem_1.TimerSystem.Remove(this.xii), this.xii = void 0)
        }
        SetPercentNitrogen(t) {
            t !== this.r5f && (this.a5f.SetFillAmount(t), 1 === t ? (this.SetChangeColorNitrogen(!0), this
                .PlayTweenAnim(4)) : 1 === this.r5f && this.SetChangeColorNitrogen(!1), this.r5f = t)
        }
        SetPercentAccelerator(t) {
            t !== this.o5f && (this.h5f.SetFillAmount(t), 1 === t ? (this.SetChangeColorAccelerator(!0), this
                .PlayTweenAnim(4)) : 1 === this.o5f && this.SetChangeColorAccelerator(!1), this.o5f = t)
        }
        SetChangeColorNitrogen(t) {
            this.n5f !== t && (this.n5f = t, this.a5f.SetChangeColor(t, this.a5f.changeColor))
        }
        SetChangeColorAccelerator(t) {
            this.s5f !== t && (this.s5f = t, this.h5f.SetChangeColor(t, this.h5f.changeColor))
        }
        SetNitrogen(t) {
            this.l5f !== t && (this.l5f = t, this.GetItem(0)
                .SetUIActive(!t), this.GetItem(2)
                .SetUIActive(t))
        }
        GetTargetVisible() {
            return this.Lti
        }
        InitTweenAnim(t) {
            this.TweenAnimPlayer.InitTweenAnim(t, this.GetItem(t))
        }
        PlayTweenAnim(t) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "[自动奔跑]PlayTweenAnim", ["type", t]), this
                .TweenAnimPlayer.PlayTweenAnim(t)
        }
        StopTweenAnim(t) {
            this.TweenAnimPlayer.StopTweenAnim(t)
        }
    }(exports.MotorcycleAutoMovingItem = MotorcycleAutoMovingItem)
    .Xii = Stats_1.Stat.Create("MotorcycleAutoMovingItemCloseAnim");
//# sourceMappingURL=MotorcycleAutoMovingItem.js.map
