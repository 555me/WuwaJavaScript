"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarLinNai = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    BuffById_1 = require("../../../../../../Core/Define/ConfigQuery/BuffById"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarLinNaiSlot_1 = require("./SpecialEnergyBarLinNaiSlot");
class NeedleNumber {
    constructor() {
        this.vig = !0, this.le = 0, this.yig = [], this.Vfn = 0, this.Sig = 1, this.o0g = 1, this.qFg = !1
    }
    SetTargetMode(t) {
        this.vig = t
    }
    ResetTarget(t, i) {
        this.Vfn = 0, this.yig.length = 0, this.yig.push(t), void 0 !== i && this.yig.push(i), this.Sig = Math.abs(
            this.Sig)
    }
    get Speed() {
        return this.Sig
    }
    SetSpeed(t, i = !1) {
        this.vig && (t = Math.abs(t)), this.o0g = t, (i || !this.vig || this.vig && (this.IsDone() || 0 !== t)) && (
            this.Sig = t)
    }
    SetCurrent(t) {
        this.qFg = this.le !== t, this.le = t
    }
    ForceTo(t) {
        this.SetCurrent(t), this.vig && this.ResetTarget(t)
    }
    Restart() {
        this.vig || this.SetCurrent(MathUtils_1.MathUtils.Clamp(this.le, 0, 1))
    }
    IsDone() {
        return this.vig ? !this.qFg && this.Vfn >= this.yig.length : !this.qFg && (0 === this.Sig || this.le < 0 ||
            1 < this.le)
    }
    Tick(t) {
        if (this.vig) {
            if (this.Vfn >= this.yig.length) return;
            var i = this.yig[this.Vfn],
                s = Math.sign(i - this.le);
            this.le += s * this.Sig * t, (0 < s && this.le >= i || s < 0 && this.le <= i) && (this.le = i, this
                .Sig = this.o0g, this.Vfn++)
        } else this.le += this.Sig * t;
        this.qFg = !1
    }
    Get() {
        return this.le
    }
}
const PAINT_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2,
    PAINT_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max,
    ENERGY_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1,
    ENERGY_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max,
    JUMP_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3,
    SPACEBTN_CONFIG = 150901,
    E_SPACEBTN_CONFIG = 150902,
    ENERGY_DELTA_SEC = .2,
    CHECK_LOST_MOVETAG = 50;
class SpecialEnergyBarLinNai extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.$Hf = void 0, this._ii = 0, this.wZt = [], this.HJf = 300, this.jJf = (t, i,
                s) => {
                this.$Jf(i);
                var h = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID);
                .3 < Math.abs(i - s) / h ? (this.tZf.ForceTo(i / h), this.Eig = !0) : (1 === this._ii && .2 <
                    Math.abs(this.tZf.Get() - i / h) || 2 === this._ii && .1 < Math.abs(this.tZf.Get() - i /
                        h)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "琳奈能量条 速度值修正", ["n",
                    i
                ], ["c", this.tZf.Get()]), this.tZf.ForceTo(i / h), this.Eig = !0)
            }, this.WJf = (t, i, s) => {
                this.QJf(i)
            }, this.UWi = (t, i) => {
                this._Oe()
            }, this.xZf = (t, i) => {
                this.sZf()
            }, this.KJf = (t, i) => {
                this.sZf()
            }, this.uvg = (t, i) => {
                this.zIg(!0)
            }, this.ZIg = !1, this.zJf = void 0, this.BZf = !1, this.ZJf = 0, this.Mig = 0, this.tZf =
            new NeedleNumber, this.Gue = new UE.Rotator(0, 0, 0), this.Eig = !1, this.Alg = !1, this.Dlg =
            void 0, this.Iig = (t, i) => {
                661078136 === t && this.TagComponent.HasTag(1781274524) && (i ? this.Alg = !1 : (this.Alg = !0,
                    this.Dlg = TimerSystem_1.TimerSystem.Delay(() => {
                            this.Dlg = void 0, this.Alg = !1, this.Eig = !0
                        }, CHECK_LOST_MOVETAG, void 0, void 0, !0, ModelManager_1.ModelManager
                        .CharacterModel.InverseSelfCenteredTimeDilation))), this.Eig = !0
            }, this.iZf = new Map, this.rZf = new Map([
                [1, 27],
                [2, 28],
                [3, 29]
            ]), this.oZf = new Map([
                [1, 33],
                [2, 34],
                [3, 35]
            ])
    }
    OnRegisterComponent() {
        var i = new Map([
            [0, UE.UITexture],
            [23, UE.UITexture],
            [1, UE.UIArtText],
            [2, UE.UIArtText],
            [6, UE.UISliderComponent]
        ]);
        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 39; ++t) this.ComponentRegisterInfos.push([t, i.get(t) ?? UE.UIItem])
    }
    OnInitData() {
        super.OnInitData(), this.wZt.push(this.Config), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel
            .SpecialEnergyBarData.GetSpecialEnergyBarInfo(SPACEBTN_CONFIG)), this.wZt.push(ModelManager_1
            .ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(E_SPACEBTN_CONFIG))
    }
    AddEvents() {
        super.AddEvents(), this.ListenForAttributeChanged(ENERGY_ATTR_ID, this.jJf), this
            .ListenForAttributeChanged(JUMP_ATTR_ID, this.WJf), this.ListenForTagAddOrRemoveChanged(35512583,
                this.UWi), this.ListenForTagAddOrRemoveChanged(1078757575, this.UWi), this
            .ListenForTagAddOrRemoveChanged(906443840, this.Iig), this.ListenForTagAddOrRemoveChanged(661078136,
                this.Iig), this.ListenForTagAddOrRemoveChanged(958328631, this.Iig), this
            .ListenForTagAddOrRemoveChanged(-922579053, this.uvg), this.ListenForTagAddOrRemoveChanged(-
                1718607820, this.KJf), this.ListenForTagAddOrRemoveChanged(-1459213240, this.KJf), this
            .ListenForTagAddOrRemoveChanged(-405886070, this.xZf)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.$Hf = new SpecialEnergyBarLinNaiSlot_1.SpecialEnergyBarLinNaiSlot, this.$Hf.InitData(this.RoleData,
                this.Config), (this.$Hf.OwnerLogic = this)
            .$Hf.ForceHideBottomLine = !0, await this.$Hf.InitByActorAsync(this.GetItem(5)
                .GetOwner())
    }
    OnStart() {
        super.OnStart();
        for (let t = 24; t <= 38; t++) this.InitTweenAnim(t);
        this.HJf = 1e3 * (this.TweenAnimPlayer?.GetDuration(30) ?? .3)
    }
    OnBeforeShow() {
        var t;
        super.OnBeforeShow(), this._Oe(!0), this.zIg(!0), 0 === this._ii ? (t = this.AttributeComponent
            .GetCurrentValue(PAINT_ATTR_ID) / this.AttributeComponent.GetCurrentValue(PAINT_MAX_ATTR_ID),
            this.f4g(t)) : (this.QJf(), this.Tig(), this._Zf(0))
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    OnBarPercentChanged() {
        var t = this.PercentMachine.GetCurPercent();
        this.f4g(t)
    }
    _Oe(t = !1) {
        this.TagComponent.HasTag(1078757575) ? this.Owt(1, t) : this.TagComponent.HasTag(35512583) ? this.Owt(2,
            t) : this.Owt(0, t)
    }
    Owt(t, i = !1) {
        if (t !== this._ii || i) {
            var s = this._ii,
                h = (this._ii = t, this.ZJf = 0, this.AttributeComponent.GetCurrentValue(ENERGY_ATTR_ID)),
                e = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID),
                i = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "琳奈能量条改变状态", ["new", t], ["old",
                    s], ["a64", this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID)], ["a62", h], ["a66",
                        this.AttributeComponent.GetCurrentValue(JUMP_ATTR_ID)
                    ]), this.TweenAnimPlayer?.StopAll(), 0 === t);
            switch (this.GetArtText(2)
                .SetUIActive(!i), t) {
                case 0:
                    this.BZf = !1;
                    var r = this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID),
                        a = r / this.AttributeComponent.GetCurrentValue(PAINT_MAX_ATTR_ID);
                    this.GetSlider(6)
                        .SetValue(a), this.GetArtText(1)
                        .SetText("000"), 2 === s ? (this.PlayTweenAnim(30), 0 < r && (this.zJf = TimerSystem_1
                            .TimerSystem.Delay(() => {
                                    this.zJf = void 0, 0 === t && (this.BZf = !0, this.PlayTweenAnim(24))
                                }, this.HJf, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel
                                .InverseSelfCenteredTimeDilation))) : 0 < r && (this.BZf = !0, this
                            .PlayTweenAnim(24));
                    break;
                case 1:
                    this.tZf.SetCurrent(h / e), this.Eig = !0, this.PlayTweenAnim(25);
                    break;
                case 2:
                    this.tZf.SetCurrent(h / e), this.Eig = !0, this.PlayTweenAnim(0 === s ? 36 : 26)
            }
            this.UAg(), this.zIg(), this.sZf()
        }
    }
    zIg(t = !1) {
        var i = this.TagComponent?.HasTag(-922579053) ?? !1;
        !t && this.ZIg === i || this.PlayTweenAnim(i ? 38 : 37), this.ZIg = i
    }
    GetKeyEnable() {
        return 0 === this._ii ? super.GetKeyEnable() : 1 === this._ii || this.TagComponent.HasTag(-405886070) ||
            this.TagComponent.HasTag(-1718607820) || this.TagComponent.HasTag(-1459213240)
    }
    sZf() {
        2 === this._ii ? this.TagComponent.HasTag(-1718607820) || this.TagComponent.HasTag(-1459213240) ? (this
            .$Hf?.SwitchKeyItem(this.wZt[2], !0), this.$Hf?.RefreshKeyEnable(!0, !0)) : (this.$Hf
            ?.SwitchKeyItem(this.wZt[1], !0), this.$Hf?.RefreshKeyEnable(this.TagComponent.HasTag(-
                405886070), !0)) : (this.$Hf?.SwitchKeyItem(this.wZt[0]), 1 === this._ii && this.$Hf
            ?.RefreshKeyEnable(!0, !0))
    }
    f4g(t) {
        1 === this._ii && 0 !== t || this.GetSlider(6)
            .SetValue(t), 0 === this._ii && (this.ZJf < 1 && 1 <= t ? this.PlayTweenAnim(32) : this.BZf || this
                .zJf || (this.BZf = !0, this.PlayTweenAnim(24))), this.ZJf = t
    }
    Tig() {
        if (this.Eig = !1, 1 === this._ii) {
            var i = this.TagComponent.HasTag(958328631) ? 15090000129 : 15090000104,
                i = BuffById_1.configBuffById.GetConfig(i)
                ?.ModifierMagnitude[0] ?? 0;
            i ? (s = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID), this.tZf.SetSpeed(i / s /
                ENERGY_DELTA_SEC, !0)) : this.tZf.SetSpeed(14 / ENERGY_DELTA_SEC / 100, !0), this.Rig()
        } else if (2 === this._ii) {
            let t = 0;
            var i = this.TagComponent.HasTag(661078136) || this.Alg,
                s = this.TagComponent.HasTag(906443840);
            i && s ? (this.Rig(), this.tZf.SetSpeed(0)) : i ? t = this.TagComponent.HasTag(958328631) ?
                15090000149 : 15090000142 : s ? t = this.TagComponent.HasTag(958328631) ? 15090000148 :
                15090000141 : (this.Rig(), this.tZf.SetSpeed(0)), t && ((i = BuffById_1.configBuffById
                        .GetConfig(t)
                        ?.ModifierMagnitude[0] ?? 0) ? (s = i / ENERGY_DELTA_SEC / this.AttributeComponent
                        .GetCurrentValue(ENERGY_MAX_ATTR_ID), this.tZf.SetTargetMode(!1), this.tZf.SetSpeed(s)
                        ) : this.Rig())
        }
    }
    Rig() {
        var t = this.Mig;
        this.tZf.SetTargetMode(!0), this.tZf.ResetTarget(t)
    }
    $Jf(t) {
        t /= this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID);
        this.tZf.IsDone() && this.tZf.Restart(), this.Mig = t, 1 === this._ii && this.Rig()
    }
    _Zf(s) {
        if (0 !== this._ii && (this.Eig && this.Tig(), !this.tZf.IsDone())) {
            var h = this.BuffComponent?.GetTimeScale() ?? 1;
            this.tZf.Tick(.001 * s * h);
            let t = this.tZf.Get(),
                i = (t = MathUtils_1.MathUtils.Clamp(t, 0, 1), MathUtils_1.MathUtils.Lerp(.437, .562, t));
            .562 <= i && (i = .58), this.GetTexture(0)
                .SetFillAmount(i), this.GetTexture(23)
                .SetFillAmount(i), this.Gue.Yaw = MathUtils_1.MathUtils.Lerp(15, -15, t), this.GetItem(18)
                .SetUIRelativeRotation(this.Gue);
            var s = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID) / 100,
                h = Math.floor(s * t),
                s = (this.GetArtText(1)
                    .SetText(h.toString()
                        .padStart(3, "0")), this.GetArtText(2)
                    .SetText(h.toString()), 1 <= this.Mig && this.tZf.IsDone());
            s && 1 === this._ii && this.PlayTweenAnim(31), 1 === this._ii && (t = 1 - t, h = this.PercentMachine
                .GetCurPercent(), .2 < Math.abs(t - h) && (t = MathUtils_1.MathUtils.Clamp(t, h - .2, h +
                    .2)), this.GetSlider(6)
                .SetValue(t))
        }
    }
    QJf(i) {
        if (i = i ?? this.AttributeComponent.GetCurrentValue(JUMP_ATTR_ID), 2 === this._ii)
            for (let t = 1; t <= 3; t++) t <= i ? 1 !== this.iZf.get(t) && (this.iZf.set(t, 1), this
                .PlayTweenAnim(this.rZf.get(t))) : -1 !== this.iZf.get(t) && (this.iZf.set(t, -1), this
                .PlayTweenAnim(this.oZf.get(t)));
        else
            for (let t = 1; t <= 3; t++) - 1 !== this.iZf.get(t) && (this.iZf.set(t, -1), this.PlayTweenAnim(
                this.oZf.get(t)))
    }
    UAg() {
        this.QJf(), this.GetItem(10)
            ?.SetUIActive(2 === this._ii), this.GetItem(12)
            ?.SetUIActive(2 === this._ii), this.GetItem(14)
            ?.SetUIActive(2 === this._ii)
    }
    Tick(t) {
        super.Tick(t), this.$Hf?.Tick(t), this._Zf(t)
    }
    OnBeforeDestroy() {
        this.zJf && (TimerSystem_1.TimerSystem.Remove(this.zJf), this.zJf = void 0), this.Dlg && (TimerSystem_1
            .TimerSystem.Remove(this.Dlg), this.Dlg = void 0), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarLinNai = SpecialEnergyBarLinNai;
//# sourceMappingURL=SpecialEnergyBarLinNai.js.map
