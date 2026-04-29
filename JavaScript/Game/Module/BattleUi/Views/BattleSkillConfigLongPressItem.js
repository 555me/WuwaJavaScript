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
        super(...arguments), this.HIt = void 0, this._ii = 0, this.TargetActive = !1, this.a1p = void 0, this.IO = void 0, this.r1t = 0, this.ae = 0, this.UOt = !0, this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.mHC = void 0, this.uvl = t => {
            this.gHC(t) && (this.r1t <= 0 ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "技能按钮长按提示播放失败, 长按时间不合法", ["duration", this.r1t]) : this.h1p())
        }, this.mvl = t => {
            this.gHC(t) && (this.l1p(), this.a1p?.SetFillAmount(0))
        }, this._1p = !1, this.Xup = 0, this.Mot = void 0, this.c1p = void 0, this.Yup = void 0, this.u1p = 0, this.d1p = 1, this.zup = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.Jup = !0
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
        this.a1p = this.GetTexture(0), this.a1p.SetFillAmount(0), this.Eah.InitTweenAnim(4, this.GetItem(4)), this.SetComponentActive(this.TargetActive), this.HIt = new BattleSkillInputHandler_1.BattleSkillInputHandler, this.HIt.InitCallback(this.uvl, this.mvl), this.IO && (this.HIt.SetActionType(this.IO), this.HIt.AddActionTypes(this.mHC)), this.g1p(), this.Owt(0, !0)
    }
    OnBeforeShow() {
        this.HIt && ControllerHolder_1.ControllerHolder.InputController.AddInputHandler(this.HIt)
    }
    OnAfterHide() {
        this.HIt && ControllerHolder_1.ControllerHolder.InputController.RemoveInputHandler(this.HIt)
    }
    SetComponentActive(t) {
        this.TargetActive === t && !this.UOt || (this.TargetActive = t, this.InAsyncLoading()) || (this.UOt = !1, this.SetActive(t), this.a1p?.SetFillAmount(0))
    }
    SetAction(t) {
        this.IO !== t && (this.IO = t, this.HIt?.SetActionType(t), this.HIt?.AddActionTypes(this.mHC), this.l1p(), this.a1p?.SetFillAmount(0))
    }
    SetSharedFxActions(t) {
        this.mHC = t, this.HIt?.AddActionTypes(t)
    }
    gHC(t) {
        return !(!this.mHC || !this.mHC.includes(t)) || this.IO === t
    }
    SetDuration(t) {
        this.r1t = t * TimeUtil_1.TimeUtil.InverseMillisecond
    }
    h1p() {
        this.ae = Time_1.Time.WorldTime
    }
    l1p() {
        this.ae = 0, this.a1p?.SetFillAmount(0)
    }
    Tick(t) {
        var i;
        0 === this._ii ? this.ae <= 0 || this.r1t <= 0 || (i = Time_1.Time.WorldTime - this.ae, 1 === (i = Math.min(1, i / this.r1t)) ? this.l1p() : this.a1p?.SetFillAmount(i)) : this.Zup(t)
    }
    Owt(t, i = !1) {
        var s;
        this._ii === t && !i || (i = 0 === t, s = this._1p, this.GetItem(5).SetUIActive(i), this.GetItem(1).SetUIActive(!s), this.GetItem(6).SetUIActive(!i), this.GetItem(2).SetUIActive(s), (0 === t ? this.a1p : (this.GetText(3).SetText("0"), this.c1p))?.SetFillAmount(0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 状态", ["cid", this.ComponentId], ["action", this.IO], ["state", t]), this._ii = t)
    }
    g1p() {
        this.c1p || (this.c1p = this.GetTexture(7), this.GetText(3).SetText("0"), this.Yup = this.GetSprite(8)), this.RefreshAttributeValue(this.u1p)
    }
    SetCustomLogicParam(i, s = -1, e = 0) {
        if (i) {
            var h = (this.Mot = i).AttributeUsageMode;
            if (this._1p = 1 === h, this._1p) {
                let t = 0;
                7 === s || i.HasHoldRingFxRestore() ? (this.Xup = 0) < e || i.HasHoldRingFxRestore() ? ([r, o] = i.GetHoldRingFxRestoreInfo(), t = o, this.zup.Init(r, o), this.zup.SetTargetPercent(1)) : (this.zup.Init(0, .001), this.zup.SetTargetPercent(0), this.c1p.SetFillAmount(0)) : this.Xup = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 启用", ["cid", this.ComponentId], ["action", this.IO], ["from", s], ["param", e], ["attrMode", h], ["restoreMode", this.Xup], ["duration", t], ["fxNum", i.HoldRingFxRestoreFxNum]);
                var o, r = i.AttributeUsageParams;
                this.d1p = Math.max((r && r[0]) ?? 100, 1), this.RefreshAttributeValue(i.GetAttribute()), this.Zup(0)
            }
        }
    }
    Zup(t) {
        1 === this._ii && 0 === this.Xup && this.zup.Update(t * Time_1.Time.TimeDilation) && this.c1p.SetFillAmount(this.zup.GetCurPercent())
    }
    RefreshAttributeValue(t) {
        var i, s;
        this._1p && (this.c1p ? (1 <= (i = t / this.d1p) ? this.Owt(0) : this.Owt(1), this.ecp(1 <= i), 1 === this._ii && 1 === this.Xup && this.c1p.SetFillAmount(i), i = Math.floor(t / this.d1p), (s = this.Mot?.HoldRingFxRestoreFxNum ?? 0) < i && this.Eah?.PlayTweenAnim(4), this.GetText(3).SetText(i.toString()), this.Mot && (this.Mot.HoldRingFxRestoreFxNum = i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 数量", ["cid", this.ComponentId], ["action", this.IO], ["fxNum", i], ["fxNumOld", s], ["a62", t])) : this.u1p = t)
    }
    ecp(t) {
        var i;
        this._1p && this.Yup && (BattleSkillConfigLongPressItem.Q_p || (i = CommonParamById_1.configCommonParamById.GetStringConfig("SkillButton_HoldFx_Flag_Gray"), BattleSkillConfigLongPressItem.X_p = UE.Color.FromHex(i), BattleSkillConfigLongPressItem.Y_p = this.Yup.GetColor(), BattleSkillConfigLongPressItem.Q_p = !0), this.Jup !== t) && (this.Jup = t, this.Yup.SetColor(t ? BattleSkillConfigLongPressItem.Y_p : BattleSkillConfigLongPressItem.X_p))
    }
}(exports.BattleSkillConfigLongPressItem = BattleSkillConfigLongPressItem).Y_p = void 0, BattleSkillConfigLongPressItem.X_p = void 0, BattleSkillConfigLongPressItem.Q_p = !1;
//# sourceMappingURL=BattleSkillConfigLongPressItem.js.map