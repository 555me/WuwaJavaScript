"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarAoGuSiTa = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    BattleUiNiagaraItem_1 = require("../../BattleUiNiagaraItem"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarKeyItem_1 = require("../SpecialEnergyBarKeyItem"),
    SpecialEnergyBarAoGuSiTaSlot_1 = require("./SpecialEnergyBarAoGuSiTaSlot"),
    EFFECT_BASE_PERCENT = 18 / 41,
    ultraTag = 1519720150,
    energyTag = -2009755465,
    CURVE_PATH =
    "/Game/Aki/UI/UIResources/UiFight/Curve/Ani_UiItem_BarAogusita/Curve_UiItem_BarAogusita_Y.Curve_UiItem_BarAogusita_Y",
    X_MIN = -207,
    X_MAX = 221;
class SpecialEnergyBarAoGuSiTa extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.wZt = [], this.Rdt = void 0, this.gUd = void 0, this.CUd = void 0, this
            .EIu = !1, this.pUd = !1, this.vUd = !1, this.yUd = 0, this.TDe = void 0, this.Nml = !1, this.SUd =
            0, this.l3d = void 0, this.Jh = void 0, this.Zyn = (t, i) => {
                this.MUd(i)
            }, this.EUd = t => {
                this.OnEnergyTagChangedC(t)
            }, this.IUd = (t, i, e) => {
                this.OnAttributeChangedB()
            }, this.TUd = (t, i, e) => {
                this.OnAttributeChangedB()
            }, this.fGr = (t, i) => {
                t ? this.TDe = TimerSystem_1.TimerSystem.Delay(() => {
                        this.TDe = void 0
                    }, i * TimeUtil_1.TimeUtil.InverseMillisecond) : TimerSystem_1.TimerSystem.Has(this.TDe) &&
                    (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISliderComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UINiagara],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UINiagara]
        ]
    }
    OnInitData() {
        this.wZt.push(this.Config), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData
                .GetSpecialEnergyBarInfo(130601)), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel
                .SpecialEnergyBarData.GetSpecialEnergyBarInfo(130602)), this.gUd = ModelManager_1.ModelManager
            .BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(130603), this.AttributeId = this.gUd
            .AttributeId, this.MaxAttributeId = this.gUd.MaxAttributeId, this.SUd = this.gUd.ExtraFloatParams[
            0] * TimeUtil_1.TimeUtil.InverseMillisecond
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), t.push(this.InitKeyItem(this.GetItem(13))), t.push(this.NWr()),
            await Promise.all(t)
    }
    async InitBarItem() {
        this.Rdt = new SpecialEnergyBarAoGuSiTaSlot_1.SpecialEnergyBarAoGuSiTaSlot, this.Rdt
            .ForceHideBottomLine = !0, this.Rdt.ForceEffectBasePercent = EFFECT_BASE_PERCENT, this.Rdt.InitData(
                this.RoleData, this.Config, !0), await this.Rdt.InitByActorAsync(this.GetItem(4)
                .GetOwner())
    }
    async InitKeyItem(t) {
        Info_1.Info.IsInTouch() || (this.KeyItem = new SpecialEnergyBarKeyItem_1.SpecialEnergyBarKeyItem, this
            .KeyItem.SetConfig(this.gUd), await this.KeyItem.CreateThenShowByResourceIdAsync(
                "UiItem_EnergyBarHotKey", t))
    }
    async NWr() {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(CURVE_PATH, UE.CurveFloat, t => {
            t ? this.CUd = t : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17,
                "[SpecialEnergyBarAoGuSiTa]加载曲线失败", ["path", CURVE_PATH]), i.SetResult()
        }, 103), i.Promise
    }
    OnStart() {
        this.InitTweenAnim(14), this.InitTweenAnim(15), this.InitTweenAnim(16), this.l3d =
            new BattleUiNiagaraItem_1.BattleUiNiagaraItem(this.GetUiNiagara(17)), this.l3d.Duration = 500, this
            .GetItem(10)
            ?.SetAlpha(1);
        var t = this.TagComponent?.HasTag(ultraTag) ?? !1,
            t = (this.MUd(t, !0), this.OnAttributeChangedB(!0), this.TagComponent?.GetTagCount(energyTag) ?? 0);
        this.OnEnergyTagChangedC(t, !0), this.Gdl(!0), this.eht(), this.Jh = this.RoleData?.EntityHandle?.Entity
    }
    OnBeforeDestroy() {
        this.l3d && (this.l3d.Stop(), this.l3d = void 0), super.OnBeforeDestroy()
    }
    ClearAllTweenAnim() {
        this.StopTweenAnim(16), super.ClearAllTweenAnim()
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(ultraTag, this.Zyn), this
            .ListenForTagCountChanged(energyTag, this.EUd), this.ListenForAttributeChanged(this.wZt[1]
                .AttributeId, this.IUd), this.ListenForAttributeChanged(this.wZt[1].MaxAttributeId, this.TUd),
            this.Jh && EventSystem_1.EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName
                .OnAbsoluteTimeStop, this.fGr)
    }
    RemoveEvents() {
        super.RemoveEvents(), this.RemoveListenAttributeChanged(this.wZt[1].AttributeId, this.IUd), this
            .RemoveListenAttributeChanged(this.wZt[1].MaxAttributeId, this.TUd), this.Jh && EventSystem_1
            .EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName.OnAbsoluteTimeStop, this.fGr)
    }
    OnAttributeChangedB(t = !1) {
        var i = this.AttributeComponent.GetCurrentValue(this.wZt[1].AttributeId),
            e = this.AttributeComponent.GetCurrentValue(this.wZt[1].MaxAttributeId);
        let s = 0;
        0 < e && (s = i / e);
        var h = this.GetTexture(3),
            e = (h?.SetFillAmount(s), e <= i);
        this.vUd === e && !t || (this.vUd = e, h?.SetUIActive(!e), this.GetItem(9)
            ?.SetUIActive(e), e ? (this.StopTweenAnim(15), this.PlayTweenAnim(14)) : (this.StopTweenAnim(
                14), this.PlayTweenAnim(15)), t) || this.eht()
    }
    OnEnergyTagChangedC(t, i = !1) {
        this.bUd(Math.min(t, 2), i)
    }
    bUd(t, i = !1) {
        this.yUd === t && !i || (this.yUd = t, this.GetItem(1)
            ?.SetUIActive(0 < t), this.GetItem(2)
            ?.SetUIActive(1 < t), i) || this.eht()
    }
    OnAttributeChanged() {
        super.OnAttributeChanged(), 0 < this.PercentMachine.GetTargetPercent() && this.l3d?.Play()
    }
    OnBarPercentChanged() {
        this.Gdl()
    }
    Gdl(t = !1) {
        var i = this.PercentMachine.GetCurPercent(),
            e = (this.GetTexture(5)
                .SetFillAmount(i), this.GetSlider(8)
                .SetValue(i), X_MIN + (X_MAX - X_MIN) * i),
            s = this.CUd?.GetFloatValue(e) ?? i,
            h = this.GetUiNiagara(12),
            e = (h.SetAnchorOffsetX(e), h.SetAnchorOffsetY(s), this.RUd(1 <= i, t), this.GetKeyEnable());
        this.KeyItem?.RefreshKeyEnable(e, t)
    }
    RUd(t, i = !1) {
        this.pUd === t && !i || (this.pUd = t, this.GetTexture(5)
            .SetUIActive(!t), this.GetItem(7)
            .SetUIActive(!t), this.GetUiNiagara(12)
            .SetUIActive(!t), this.GetItem(11)
            .SetUIActive(t))
    }
    eht() {
        1 < this.yUd ? this.Rdt?.SetKeyItemType(2) : this.vUd ? this.Rdt?.SetKeyItemType(1) : this.Rdt
            ?.SetKeyItemType(0)
    }
    MUd(t, i = !1) {
        this.EIu === t && !i || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "奥古斯塔能量条状态改变", [
                "[false普通,true大招]", t
            ]), this.EIu = t, this.GetItem(0)
            ?.SetUIActive(!t), this.GetItem(10)
            ?.SetUIActive(t))
    }
    bMc(t) {
        this.Nml !== t && ((this.Nml = t) ? this.PlayTweenAnim(16) : (this.StopTweenAnim(16), this.GetItem(10)
            ?.SetAlpha(1)))
    }
    Tick(t) {
        super.Tick(t), this.Rdt?.Tick(t), !this.EIu || !TimerSystem_1.TimerSystem.Has(this.TDe) || (t =
            TimerSystem_1.TimerSystem.GetNextRemainTime(this.TDe)) <= 0 ? this.bMc(!1) : this.bMc(t < this
            .SUd)
    }
}
exports.SpecialEnergyBarAoGuSiTa = SpecialEnergyBarAoGuSiTa;
//# sourceMappingURL=SpecialEnergyBarAoGuSiTa.js.map
