"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarRuibeika = exports.SpecialEnergyBarRuibeikaDot = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    BattleUiTweenAnimPlayer_1 = require("../../BattleUiTweenAnimPlayer"),
    MotorcyclePercentMachine_1 = require("../../Motorcycle/MotorcyclePercentMachine"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlotItem_1 = require("../SpecialEnergyBarSlotItem");
class SpecialEnergyBarRuibeikaDot extends UiPanelBase_1.UiPanelBase {
    constructor(t = 0) {
        super(), this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.Mode = 0, this.Index =
            0, this.Lrt = !1, this.Mode = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ], 1 === this.Mode && this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    OnStart() {
        super.OnStart(), this.Eah.InitTweenAnim(0, this.GetItem(0)), this.Eah.InitTweenAnim(1, this.GetItem(1)),
            1 === this.Mode && this.Eah.InitTweenAnim(2, this.GetItem(2))
    }
    SetVisible(t, i, s = !1) {
        this.Lrt === t && !s || (t ? (this.SetUiActive(!0), 1 === this.Mode ? this.Eah.PlayTweenAnim(i ? 0 :
                2) : this.Eah.PlayTweenAnim(0)) : s ? this.SetUiActive(!1) : this.Eah.PlayTweenAnim(1), this
            .Lrt = t)
    }
    GetAniUseDuration() {
        return this.Eah.GetDuration(1)
    }
}
exports.SpecialEnergyBarRuibeikaDot = SpecialEnergyBarRuibeikaDot;
const BTN_ULTCONFIG = 130801,
    ENERGY_ATTR_DOT = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2,
    ENERGY_MAX_ATTR_DOT = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max,
    ENERGY_ATTR_ULT = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3,
    ENERGY_MAX_ATTR_ULT = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3Max;
class SpecialEnergyBarRuibeika extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.B1c = void 0, this.wZt = [], this.bF0 = [], this.PF0 = [], this.tL0 =
            new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.jSp = 1, this.iL0 = 1, this._ii = 0,
            this.uep = 1, this.AF0 = !1, this.UF0 = !1, this.DF0 = !1, this.xF0 = 0, this.TDe = void 0, this
            .rL0 = void 0, this.oL0 = 0, this.nL0 = 0, this.mav = !1
    }
    OnRegisterComponent() {
        var i = new Map([
            [9, UE.UISprite],
            [10, UE.UISprite],
            [11, UE.UISprite],
            [12, UE.UISprite]
        ]);
        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 27; ++t) this.ComponentRegisterInfos.push([t, i.get(t) ?? UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.B1c = new SpecialEnergyBarSlotItem_1.SpecialEnergyBarSlotItem, t.push(this.B1c
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), t.push(this.InitKeyItem(this.GetItem(13))), await Promise.all(t), this.lL0(
            this.bF0, 2, 1, 1), this.lL0(this.PF0, 4, 3, 2), await super.OnBeforeStartAsync()
    }
    lL0(i, t, s, e) {
        var h = this.GetItem(t),
            r = this.GetItem(s);
        for (let t = 0; t < 34; t++) {
            var a = 0 === t ? h.GetOwner() : LguiUtil_1.LguiUtil.DuplicateActor(h.GetOwner(), r),
                _ = new SpecialEnergyBarRuibeikaDot(e);
            _.SkipDestroyActor = !0, _.Index = t, _.CreateByActorAsync(a), i.push(_)
        }
    }
    AddEvents() {
        super.AddEvents();
        var t = s => (t, i) => {
                i && this.Owt(s)
            },
            t = (this.ListenForTagAddOrRemoveChanged(-729811300, t(0)), this.ListenForTagAddOrRemoveChanged(-
                    1803752494, t(1)), this.ListenForTagAddOrRemoveChanged(-705162633, t(2)), this
                .ListenForTagAddOrRemoveChanged(1436798628, (t, i) => {
                    this.BF0(i)
                }), s => (t, i) => {
                    i && this.sL0(s)
                });
        this.ListenForTagAddOrRemoveChanged(1488190348, t(1)), this.ListenForTagAddOrRemoveChanged(1447974666,
                t(2)), this.ListenForTagAddOrRemoveChanged(1792016084, t(3)), this
            .ListenForTagAddOrRemoveChanged(-89140589, (t, i) => {
                i && this.TweenAnimPlayer?.PlayTweenAnim(23)
            }), this.jSp = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_DOT), this.aL0(this
                .AttributeComponent.GetCurrentValue(ENERGY_ATTR_DOT)), this.iL0 = this.AttributeComponent
            .GetCurrentValue(ENERGY_MAX_ATTR_ULT), this.hL0(this.AttributeComponent.GetCurrentValue(
                ENERGY_ATTR_ULT)), this.ListenForAttributeChanged(ENERGY_ATTR_DOT, (t, i, s) => {
                this.aL0(i)
            }), this.ListenForAttributeChanged(ENERGY_MAX_ATTR_DOT, (t, i, s) => {
                this.jSp = i
            }), this.ListenForAttributeChanged(ENERGY_ATTR_ULT, (t, i, s) => {
                this.hL0(i)
            }), this.ListenForAttributeChanged(ENERGY_MAX_ATTR_ULT, (t, i, s) => {
                this.iL0 = i
            })
    }
    OnStart() {
        super.OnStart(), this.wZt.push(this.Config), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel
                .SpecialEnergyBarData.GetSpecialEnergyBarInfo(BTN_ULTCONFIG)), this.uep = this.GetSprite(9)
            .Width;
        for (let t = 14; t <= 23; ++t) this.InitTweenAnim(t);
        var t;
        this.TagComponent?.HasTag(-705162633) ? this.Owt(2, !0) : (t = this.TagComponent?.HasTag(-1803752494),
            this.Owt(t ? 1 : 0, !0)), this.OnBarPercentChanged()
    }
    OnBeforeDestroy() {
        this.xHe(), super.OnBeforeDestroy()
    }
    Owt(t, i = !1) {
        var s;
        this._ii === t && !i || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "瑞贝卡能量条 状态改变", ["new",
            t
        ], ["old", this._ii]), s = this._ii, 2 === (this._ii = t) ? (this.mav = !1, this.sZf(this.wZt[
                1]), this.KeyItem?.RefreshKeyEnable(!1, !0), 2 === s && !i || this.PlayTweenAnim(16),
            this.hL0(this.AttributeComponent.GetCurrentValue(ENERGY_ATTR_ULT)), this.sL0(0)) : (this
            .sZf(this.wZt[0]), this.KeyItem?.RefreshKeyEnable(this.GetKeyEnable(), !0), this.GetItem(6)
            ?.SetUIActive(0 === t), this.GetItem(7)
            ?.SetUIActive(1 === t), this.GetItem(1)
            ?.SetUIActive(!this.AF0), this.GetItem(3)
            ?.SetUIActive(this.AF0), 2 !== s && !i || this.PlayTweenAnim(17), this.PlayTweenAnim(0 ===
                t ? 14 : 15), this.aL0(this.AttributeComponent.GetCurrentValue(ENERGY_ATTR_DOT), !0)))
    }
    sZf(t) {
        t && (this.Config = t, this.KeyItem?.SetConfig(t), this.KeyItem?.SwitchToKeyInfoList(this.Config
            .KeyInfoList))
    }
    xHe() {
        this.TDe && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    BF0(t) {
        this.UF0 = t, this.DF0 = !0, 0 === this.xF0 && (this.xF0 = Math.max(this.PF0[0]?.GetAniUseDuration() ??
            .2, .2)), this.TDe = TimerSystem_1.TimerSystem.Delay(() => {
                this.TDe = void 0, this.IsShowOrShowing && this.kF0()
            }, this.xF0 * MathUtils_1.MathUtils.SecondToMillisecond, void 0, void 0, !0, ModelManager_1
            .ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)
    }
    kF0() {
        this.DF0 = !1, this.AF0 = this.UF0, this.xHe(), this.GetItem(1)
            ?.SetUIActive(!this.AF0), this.GetItem(3)
            ?.SetUIActive(this.AF0), this.aL0(this.AttributeComponent.GetCurrentValue(ENERGY_ATTR_DOT), !0)
    }
    aL0(t, i = !1) {
        var t = t / this.jSp,
            s = (this.DF0 && 1 < t * this.PF0.length && this.kF0(), this.AF0 ? this.PF0 : this.bF0),
            e = t * s.length;
        i && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, `瑞贝卡能量条 UpdateNorDot ${this._ii} v:${e} ` +
            t);
        for (let t = 0; t < s.length; ++t) s[t].SetVisible(t < e, 0 === this._ii, i)
    }
    OnBarPercentChanged() {
        this.B1c?.UpdatePercent(this.PercentMachine.GetCurPercent(), this.GetKeyEnable()), 2 !== this._ii &&
            this.KeyItem?.RefreshKeyEnable(this.GetKeyEnable(), !1)
    }
    hL0(t) {
        t /= this.iL0;
        this.GetSprite(9)
            ?.SetFillAmount(t), this.mav || this.GetItem(24)
            ?.SetUIActive(!0), this.GetItem(24)
            ?.SetAnchorOffsetX(this.uep * (t - .5))
    }
    sL0(t) {
        this.nL0 !== t && (this.mav = !1, this.nL0 = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96,
                "瑞贝卡能量条 UltLv", ["", t]), 1 === t ? this.oL0 = 18 : 2 === t ? (this.PlayTweenAnim(19), this
                .oL0 = 20) : 3 === t && (this.PlayTweenAnim(21), this.oL0 = 22), this.GetSprite(10)
            ?.SetUIActive(1 === t), this.GetSprite(11)
            ?.SetUIActive(2 === t), this.GetSprite(12)
            ?.SetUIActive(3 === t), this.GetItem(25)
            ?.SetUIActive(3 !== t), this.GetItem(26)
            ?.SetUIActive(!1), 0 < t) && (this.tL0.Init(0, +MathUtils_1.MathUtils.SecondToMillisecond), this
            .tL0.SetTargetPercent(1), this.rL0 = this.GetSprite(10 + t - 1), this.rL0?.SetFillAmount(0),
            this.KeyItem?.RefreshKeyEnable(!1, !0))
    }
    Tick(t) {
        super.Tick(t), this.tL0.Update(t) && (this.rL0?.SetFillAmount(this.tL0.GetCurPercent()), 1 <= this.tL0
            .GetCurPercent()) && (2 === this._ii && this.nL0 <= 2 && this.KeyItem?.RefreshKeyEnable(!0, !0),
            this.GetItem(26)
            ?.SetUIActive(!0), 3 === this.nL0 && (this.mav = !0), this.PlayTweenAnim(this.oL0))
    }
}
exports.SpecialEnergyBarRuibeika = SpecialEnergyBarRuibeika;
//# sourceMappingURL=SpecialEnergyBarRuibeika.js.map
