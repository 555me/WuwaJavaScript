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
    CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarLinNaiSlot_1 = require("./SpecialEnergyBarLinNaiSlot");
class NeedleNumber {
    constructor() {
        this.Cig = !0, this.le = 0, this.pig = [], this.Vfn = 0, this.vig = 1, this.n0g = 1, this.HGg = !1
    }
    SetTargetMode(t) {
        this.Cig = t
    }
    ResetTarget(t, i) {
        this.Vfn = 0, this.pig.length = 0, this.pig.push(t), void 0 !== i && this.pig.push(i), this.vig = Math.abs(this.vig)
    }
    get Speed() {
        return this.vig
    }
    SetSpeed(t, i = !1) {
        this.Cig && (t = Math.abs(t)), this.n0g = t, (i || !this.Cig || this.Cig && (this.IsDone() || 0 !== t)) && (this.vig = t)
    }
    SetCurrent(t) {
        this.HGg = this.le !== t, this.le = t
    }
    ForceTo(t) {
        this.SetCurrent(t), this.Cig && this.ResetTarget(t)
    }
    Restart() {
        this.Cig || this.SetCurrent(MathUtils_1.MathUtils.Clamp(this.le, 0, 1))
    }
    IsDone() {
        return this.Cig ? !this.HGg && this.Vfn >= this.pig.length : !this.HGg && (0 === this.vig || this.le < 0 || 1 < this.le)
    }
    Tick(t) {
        if (this.Cig) {
            if (this.Vfn >= this.pig.length) return;
            var i = this.pig[this.Vfn],
                s = Math.sign(i - this.le);
            this.le += s * this.vig * t, (0 < s && this.le >= i || s < 0 && this.le <= i) && (this.le = i, this.vig = this.n0g, this.Vfn++)
        } else this.le += this.vig * t;
        this.HGg = !1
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
        super(...arguments), this.jHf = void 0, this._ii = 0, this.wZt = [], this.OJf = 300, this.GJf = (t, i, s) => {
            this.FJf(i);
            var h = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID);
            .3 < Math.abs(i - s) / h ? (this.YJf.ForceTo(i / h), this.Sig = !0) : (1 === this._ii && .2 < Math.abs(this.YJf.Get() - i / h) || 2 === this._ii && .1 < Math.abs(this.YJf.Get() - i / h)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "琳奈能量条 速度值修正", ["n", i], ["c", this.YJf.Get()]), this.YJf.ForceTo(i / h), this.Sig = !0)
        }, this.NJf = (t, i, s) => {
            this.VJf(i)
        }, this.UWi = (t, i) => {
            this._Oe()
        }, this.UZf = (t, i) => {
            this.tZf()
        }, this.HJf = (t, i) => {
            this.tZf()
        }, this.uvg = (t, i) => {
            this.JIg(!0)
        }, this.zIg = !1, this.WJf = void 0, this.xZf = !1, this.KJf = 0, this.yig = 0, this.YJf = new NeedleNumber, this.Gue = new UE.Rotator(0, 0, 0), this.Sig = !1, this.Plg = !1, this.Alg = void 0, this.Mig = (t, i) => {
            661078136 === t && this.TagComponent.HasTag(1781274524) && (i ? this.Plg = !1 : (this.Plg = !0, this.Alg = TimerSystem_1.TimerSystem.Delay(() => {
                this.Alg = void 0, this.Plg = !1, this.Sig = !0
            }, CHECK_LOST_MOVETAG, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation))), this.Sig = !0
        }, this.zJf = new Map, this.JJf = new Map([
            [1, 27],
            [2, 28],
            [3, 29]
        ]), this.ZJf = new Map([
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
        super.OnInitData(), this.wZt.push(this.Config), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(SPACEBTN_CONFIG)), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(E_SPACEBTN_CONFIG))
    }
    AddEvents() {
        super.AddEvents(), this.ListenForAttributeChanged(ENERGY_ATTR_ID, this.GJf), this.ListenForAttributeChanged(JUMP_ATTR_ID, this.NJf), this.ListenForTagAddOrRemoveChanged(35512583, this.UWi), this.ListenForTagAddOrRemoveChanged(1078757575, this.UWi), this.ListenForTagAddOrRemoveChanged(906443840, this.Mig), this.ListenForTagAddOrRemoveChanged(661078136, this.Mig), this.ListenForTagAddOrRemoveChanged(958328631, this.Mig), this.ListenForTagAddOrRemoveChanged(-922579053, this.uvg), this.ListenForTagAddOrRemoveChanged(-1718607820, this.HJf), this.ListenForTagAddOrRemoveChanged(-1459213240, this.HJf), this.ListenForTagAddOrRemoveChanged(-405886070, this.UZf)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.jHf = new SpecialEnergyBarLinNaiSlot_1.SpecialEnergyBarLinNaiSlot, this.jHf.InitData(this.RoleData, this.Config), (this.jHf.OwnerLogic = this).jHf.ForceHideBottomLine = !0, await this.jHf.InitByActorAsync(this.GetItem(5).GetOwner())
    }
    OnStart() {
        super.OnStart();
        for (let t = 24; t <= 38; t++) this.InitTweenAnim(t);
        this.OJf = 1e3 * (this.TweenAnimPlayer?.GetDuration(30) ?? .3)
    }
    OnBeforeShow() {
        var t;
        super.OnBeforeShow(), this._Oe(!0), this.JIg(!0), 0 === this._ii ? (t = this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID) / this.AttributeComponent.GetCurrentValue(PAINT_MAX_ATTR_ID), this.f3g(t)) : (this.VJf(), this.Eig(), this.nZf(0))
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    OnBarPercentChanged() {
        var t = this.PercentMachine.GetCurPercent();
        this.f3g(t)
    }
    _Oe(t = !1) {
        this.TagComponent.HasTag(1078757575) ? this.Owt(1, t) : this.TagComponent.HasTag(35512583) ? this.Owt(2, t) : this.Owt(0, t)
    }
    Owt(t, i = !1) {
        if (t !== this._ii || i) {
            var s = this._ii,
                h = (this._ii = t, this.KJf = 0, this.AttributeComponent.GetCurrentValue(ENERGY_ATTR_ID)),
                e = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID),
                i = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "琳奈能量条改变状态", ["new", t], ["old", s], ["a64", this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID)], ["a62", h], ["a66", this.AttributeComponent.GetCurrentValue(JUMP_ATTR_ID)]), this.TweenAnimPlayer?.StopAll(), 0 === t);
            switch (this.GetArtText(2).SetUIActive(!i), t) {
                case 0:
                    this.xZf = !1;
                    var r = this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID),
                        a = r / this.AttributeComponent.GetCurrentValue(PAINT_MAX_ATTR_ID);
                    this.GetSlider(6).SetValue(a), this.GetArtText(1).SetText("000"), 2 === s ? (this.PlayTweenAnim(30), 0 < r && (this.WJf = TimerSystem_1.TimerSystem.Delay(() => {
                        this.WJf = void 0, 0 === t && (this.xZf = !0, this.PlayTweenAnim(24))
                    }, this.OJf, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation))) : 0 < r && (this.xZf = !0, this.PlayTweenAnim(24));
                    break;
                case 1:
                    this.YJf.SetCurrent(h / e), this.Sig = !0, this.PlayTweenAnim(25);
                    break;
                case 2:
                    this.YJf.SetCurrent(h / e), this.Sig = !0, this.PlayTweenAnim(0 === s ? 36 : 26)
            }
            this.RAg(), this.JIg(), this.tZf()
        }
    }
    JIg(t = !1) {
        var i = this.TagComponent?.HasTag(-922579053) ?? !1;
        !t && this.zIg === i || this.PlayTweenAnim(i ? 38 : 37), this.zIg = i
    }
    GetKeyEnable() {
        return 0 === this._ii ? super.GetKeyEnable() : 1 === this._ii || this.TagComponent.HasTag(-405886070) || this.TagComponent.HasTag(-1718607820) || this.TagComponent.HasTag(-1459213240)
    }
    tZf() {
        2 === this._ii ? this.TagComponent.HasTag(-1718607820) || this.TagComponent.HasTag(-1459213240) ? (this.jHf?.SwitchKeyItem(this.wZt[2], !0), this.jHf?.RefreshKeyEnable(!0, !0)) : (this.jHf?.SwitchKeyItem(this.wZt[1], !0), this.jHf?.RefreshKeyEnable(this.TagComponent.HasTag(-405886070), !0)) : (this.jHf?.SwitchKeyItem(this.wZt[0]), 1 === this._ii && this.jHf?.RefreshKeyEnable(!0, !0))
    }
    f3g(t) {
        1 === this._ii && 0 !== t || this.GetSlider(6).SetValue(t), 0 === this._ii && (this.KJf < 1 && 1 <= t ? this.PlayTweenAnim(32) : this.xZf || this.WJf || (this.xZf = !0, this.PlayTweenAnim(24))), this.KJf = t
    }
    Eig() {
        if (this.Sig = !1, 1 === this._ii) {
            var i = this.TagComponent.HasTag(958328631) ? 15090000129 : 15090000104,
                i = BuffById_1.configBuffById.GetConfig(i)?.ModifierMagnitude[0] ?? 0;
            i ? (s = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID), this.YJf.SetSpeed(i / s / ENERGY_DELTA_SEC, !0)) : this.YJf.SetSpeed(14 / ENERGY_DELTA_SEC / 100, !0), this.Iig()
        } else if (2 === this._ii) {
            let t = 0;
            var i = this.TagComponent.HasTag(661078136) || this.Plg,
                s = this.TagComponent.HasTag(906443840);
            i && s ? (this.Iig(), this.YJf.SetSpeed(0)) : i ? t = this.TagComponent.HasTag(958328631) ? 15090000149 : 15090000142 : s ? t = this.TagComponent.HasTag(958328631) ? 15090000148 : 15090000141 : (this.Iig(), this.YJf.SetSpeed(0)), t && ((i = BuffById_1.configBuffById.GetConfig(t)?.ModifierMagnitude[0] ?? 0) ? (s = i / ENERGY_DELTA_SEC / this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID), this.YJf.SetTargetMode(!1), this.YJf.SetSpeed(s)) : this.Iig())
        }
    }
    Iig() {
        var t = this.yig;
        this.YJf.SetTargetMode(!0), this.YJf.ResetTarget(t)
    }
    FJf(t) {
        t /= this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID);
        this.YJf.IsDone() && this.YJf.Restart(), this.yig = t, 1 === this._ii && this.Iig()
    }
    nZf(s) {
        if (0 !== this._ii && (this.Sig && this.Eig(), !this.YJf.IsDone())) {
            var h = this.BuffComponent?.GetTimeScale() ?? 1;
            this.YJf.Tick(.001 * s * h);
            let t = this.YJf.Get(),
                i = (t = MathUtils_1.MathUtils.Clamp(t, 0, 1), MathUtils_1.MathUtils.Lerp(.437, .562, t));
            .562 <= i && (i = .58), this.GetTexture(0).SetFillAmount(i), this.GetTexture(23).SetFillAmount(i), this.Gue.Yaw = MathUtils_1.MathUtils.Lerp(15, -15, t), this.GetItem(18).SetUIRelativeRotation(this.Gue);
            var s = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID) / 100,
                h = Math.floor(s * t),
                s = (this.GetArtText(1).SetText(h.toString().padStart(3, "0")), this.GetArtText(2).SetText(h.toString()), 1 <= this.yig && this.YJf.IsDone());
            s && 1 === this._ii && this.PlayTweenAnim(31), 1 === this._ii && (t = 1 - t, h = this.PercentMachine.GetCurPercent(), .2 < Math.abs(t - h) && (t = MathUtils_1.MathUtils.Clamp(t, h - .2, h + .2)), this.GetSlider(6).SetValue(t))
        }
    }
    VJf(i) {
        if (i = i ?? this.AttributeComponent.GetCurrentValue(JUMP_ATTR_ID), 2 === this._ii)
            for (let t = 1; t <= 3; t++) t <= i ? 1 !== this.zJf.get(t) && (this.zJf.set(t, 1), this.PlayTweenAnim(this.JJf.get(t))) : -1 !== this.zJf.get(t) && (this.zJf.set(t, -1), this.PlayTweenAnim(this.ZJf.get(t)));
        else
            for (let t = 1; t <= 3; t++) - 1 !== this.zJf.get(t) && (this.zJf.set(t, -1), this.PlayTweenAnim(this.ZJf.get(t)))
    }
    RAg() {
        this.VJf(), this.GetItem(10)?.SetUIActive(2 === this._ii), this.GetItem(12)?.SetUIActive(2 === this._ii), this.GetItem(14)?.SetUIActive(2 === this._ii)
    }
    Tick(t) {
        super.Tick(t), this.jHf?.Tick(t), this.nZf(t)
    }
    OnBeforeDestroy() {
        this.WJf && (TimerSystem_1.TimerSystem.Remove(this.WJf), this.WJf = void 0), this.Alg && (TimerSystem_1.TimerSystem.Remove(this.Alg), this.Alg = void 0), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarLinNai = SpecialEnergyBarLinNai;
//# sourceMappingURL=SpecialEnergyBarLinNai.js.map