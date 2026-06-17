"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillConfigLongPressItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    BattleSkillInputHandler_1 = require("./BattleSkillInputHandler"),
    BattleUiTweenAnimPlayer_1 = require("./BattleUiTweenAnimPlayer"),
    MotorcyclePercentMachine_1 = require("./Motorcycle/MotorcyclePercentMachine");
class BattleSkillConfigLongPressItem extends UiPanelBase_1.UiPanelBase {
        constructor() {
            super(...arguments), this.HIt = void 0, this._ii = 0, this.TargetActive = !1, this.GSp = void 0, this
                .IO = void 0, this.r1t = 0, this.ae = 0, this.UOt = !0, this.Eah = new BattleUiTweenAnimPlayer_1
                .BattleUiTweenAnimPlayer, this.vXC = void 0, this.uvl = t => {
                    this.yXC(t) && (this.r1t <= 0 ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                        "技能按钮长按提示播放失败, 长按时间不合法", ["duration", this.r1t]) : this.OSp())
                }, this.mvl = t => {
                    this.yXC(t) && (this.FSp(), this.GSp?.SetFillAmount(0))
                }, this.NSp = !1, this.fAp = 0, this.Mot = void 0, this.HSp = void 0, this.CAp = void 0, this.VSp =
                0, this.jSp = 1, this.pAp = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.vAp = !0
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UITexture],
                [1, UE.UIItem],
                [2, UE.UIItem],
                [3, UE.UIText],
                [4, UE.UIItem],
                [5, UE.UIItem],
                [6, UE.UIItem],
                [7, UE.UITexture],
                [8, UE.UISprite]
            ]
        }
        OnStart() {
            this.GSp = this.GetTexture(0), this.GSp.SetFillAmount(0), this.Eah.InitTweenAnim(4, this.GetItem(4)),
                this.SetComponentActive(this.TargetActive), this.HIt = new BattleSkillInputHandler_1
                .BattleSkillInputHandler, this.HIt.InitCallback(this.uvl, this.mvl), this.IO && (this.HIt
                    .SetActionType(this.IO), this.HIt.AddActionTypes(this.vXC)), this.WSp(), this.Owt(0, !0)
        }
        OnBeforeShow() {
            this.HIt && ControllerHolder_1.ControllerHolder.InputController.AddInputHandler(this.HIt)
        }
        OnAfterHide() {
            this.HIt && ControllerHolder_1.ControllerHolder.InputController.RemoveInputHandler(this.HIt)
        }
        SetComponentActive(t) {
            this.TargetActive === t && !this.UOt || (this.TargetActive = t, this.InAsyncLoading()) || (this.UOt = !
                1, this.SetActive(t), this.GSp?.SetFillAmount(0))
        }
        SetAction(t) {
            this.IO !== t && (this.IO = t, this.HIt?.SetActionType(t), this.HIt?.AddActionTypes(this.vXC), this
            .FSp(), this.GSp?.SetFillAmount(0))
        }
        SetSharedFxActions(t) {
            this.vXC = t, this.HIt?.AddActionTypes(t)
        }
        yXC(t) {
            return !(!this.vXC || !this.vXC.includes(t)) || this.IO === t
        }
        SetDuration(t) {
            this.r1t = t * TimeUtil_1.TimeUtil.InverseMillisecond
        }
        OSp() {
            this.ae = Time_1.Time.WorldTime
        }
        FSp() {
            this.ae = 0, this.GSp?.SetFillAmount(0)
        }
        Tick(t) {
            var i;
            0 === this._ii ? this.ae <= 0 || this.r1t <= 0 || (i = Time_1.Time.WorldTime - this.ae, 1 === (i = Math
                .min(1, i / this.r1t)) ? this.FSp() : this.GSp?.SetFillAmount(i)) : this.yAp(t)
        }
        Owt(t, i = !1) {
            var s;
            this._ii === t && !i || (i = 0 === t, s = this.NSp, this.GetItem(5)
                .SetUIActive(i), this.GetItem(1)
                .SetUIActive(!s), this.GetItem(6)
                .SetUIActive(!i), this.GetItem(2)
                .SetUIActive(s), (0 === t ? this.GSp : (this.GetText(3)
                    .SetText("0"), this.HSp))
                ?.SetFillAmount(0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 状态", [
                    "cid", this.ComponentId
                ], ["action", this.IO], ["state", t]), this._ii = t)
        }
        WSp() {
            this.HSp || (this.HSp = this.GetTexture(7), this.GetText(3)
                .SetText("0"), this.CAp = this.GetSprite(8)), this.RefreshAttributeValue(this.VSp)
        }
        SetCustomLogicParam(i, s = -1, e = 0) {
            if (i) {
                var h = (this.Mot = i)
                    .AttributeUsageMode;
                if (this.NSp = 1 === h, this.NSp) {
                    let t = 0;
                    7 === s || i.HasHoldRingFxRestore() ? (this.fAp = 0) < e || i.HasHoldRingFxRestore() ? ([r, o] =
                            i.GetHoldRingFxRestoreInfo(), t = o, this.pAp.Init(r, o), this.pAp.SetTargetPercent(1)
                            ) : (this.pAp.Init(0, .001), this.pAp.SetTargetPercent(0), this.HSp.SetFillAmount(0)) :
                        this.fAp = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 启用", ["cid",
                            this.ComponentId
                        ], ["action", this.IO], ["from", s], ["param", e], ["attrMode", h], ["restoreMode", this
                            .fAp
                        ], ["duration", t], ["fxNum", i.HoldRingFxRestoreFxNum]);
                    var o, r = i.AttributeUsageParams;
                    this.jSp = Math.max((r && r[0]) ?? 100, 1), this.RefreshAttributeValue(i.GetAttribute()), this
                        .yAp(0)
                }
            }
        }
        yAp(t) {
            1 === this._ii && 0 === this.fAp && this.pAp.Update(t * Time_1.Time.TimeDilation) && this.HSp
                .SetFillAmount(this.pAp.GetCurPercent())
        }
        RefreshAttributeValue(t) {
            var i, s;
            this.NSp && (this.HSp ? (1 <= (i = t / this.jSp) ? this.Owt(0) : this.Owt(1), this.SAp(1 <= i), 1 ===
                this._ii && 1 === this.fAp && this.HSp.SetFillAmount(i), i = Math.floor(t / this.jSp), (s =
                    this.Mot?.HoldRingFxRestoreFxNum ?? 0) < i && this.Eah?.PlayTweenAnim(4), this.GetText(
                    3)
                .SetText(i.toString()), this.Mot && (this.Mot.HoldRingFxRestoreFxNum = i), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 数量", ["cid", this.ComponentId], [
                    "action", this.IO
                ], ["fxNum", i], ["fxNumOld", s], ["a62", t])) : this.VSp = t)
        }
        SAp(t) {
            var i;
            this.NSp && this.CAp && (BattleSkillConfigLongPressItem.dRp || (i = CommonParamById_1
                .configCommonParamById.GetStringConfig("SkillButton_HoldFx_Flag_Gray"),
                BattleSkillConfigLongPressItem.mRp = UE.Color.FromHex(i), BattleSkillConfigLongPressItem
                .gRp = this.CAp.GetColor(), BattleSkillConfigLongPressItem.dRp = !0), this.vAp !== t) && (this
                .vAp = t, this.CAp.SetColor(t ? BattleSkillConfigLongPressItem.gRp :
                    BattleSkillConfigLongPressItem.mRp))
        }
    }(exports.BattleSkillConfigLongPressItem = BattleSkillConfigLongPressItem)
    .gRp = void 0, BattleSkillConfigLongPressItem.mRp = void 0, BattleSkillConfigLongPressItem.dRp = !1;
//# sourceMappingURL=BattleSkillConfigLongPressItem.js.map
