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
        this.ijf = !0, this.le = 0, this.rjf = [], this.Vfn = 0, this.ojf = 1, this.kJf = 1, this.Sig = !1
    }
    SetTargetMode(t) {
        this.ijf = t
    }
    ResetTarget(t, i) {
        this.Vfn = 0, this.rjf.length = 0, this.rjf.push(t), void 0 !== i && this.rjf.push(i), this.ojf = Math.abs(this.ojf)
    }
    get Speed() {
        return this.ojf
    }
    SetSpeed(t, i = !1) {
        this.ijf && (t = Math.abs(t)), this.kJf = t, (i || !this.ijf || this.ijf && (this.IsDone() || 0 !== t)) && (this.ojf = t)
    }
    SetCurrent(t) {
        this.Sig = this.le !== t, this.le = t
    }
    ForceTo(t) {
        this.SetCurrent(t), this.ijf && this.ResetTarget(t)
    }
    Restart() {
        this.ijf || this.SetCurrent(MathUtils_1.MathUtils.Clamp(this.le, 0, 1))
    }
    IsDone() {
        return this.ijf ? !this.Sig && this.Vfn >= this.rjf.length : !this.Sig && (0 === this.ojf || this.le < 0 || 1 < this.le)
    }
    Tick(t) {
        if (this.ijf) {
            if (this.Vfn >= this.rjf.length) return;
            var i = this.rjf[this.Vfn],
                s = Math.sign(i - this.le);
            this.le += s * this.ojf * t, (0 < s && this.le >= i || s < 0 && this.le <= i) && (this.le = i, this.ojf = this.kJf, this.Vfn++)
        } else this.le += this.ojf * t;
        this.Sig = !1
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
        super(...arguments), this.t3f = void 0, this._ii = 0, this.wZt = [], this.x7f = 300, this.B7f = (t, i, s) => {
            this.k7f(i);
            var h = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID);
            .3 < Math.abs(i - s) / h ? (this.W7f.ForceTo(i / h), this.sjf = !0) : (1 === this._ii && .2 < Math.abs(this.W7f.Get() - i / h) || 2 === this._ii && .1 < Math.abs(this.W7f.Get() - i / h)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "琳奈能量条 速度值修正", ["n", i], ["c", this.W7f.Get()]), this.W7f.ForceTo(i / h), this.sjf = !0)
        }, this.q7f = (t, i, s) => {
            this.O7f(i)
        }, this.UWi = (t, i) => {
            this._Oe()
        }, this.A9f = (t, i) => {
            this.z7f()
        }, this.G7f = (t, i) => {
            this.z7f()
        }, this.eZf = (t, i) => {
            this._eg(!0)
        }, this.ueg = !1, this.V7f = void 0, this.D9f = !1, this.j7f = 0, this.njf = 0, this.W7f = new NeedleNumber, this.Gue = new UE.Rotator(0, 0, 0), this.sjf = !1, this.bKf = !1, this.RKf = void 0, this.ajf = (t, i) => {
            661078136 === t && this.TagComponent.HasTag(1781274524) && (i ? this.bKf = !1 : (this.bKf = !0, this.RKf = TimerSystem_1.TimerSystem.Delay(() => {
                this.RKf = void 0, this.bKf = !1, this.sjf = !0
            }, CHECK_LOST_MOVETAG, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation))), this.sjf = !0
        }, this.Q7f = new Map, this.K7f = new Map([
            [1, 27],
            [2, 28],
            [3, 29]
        ]), this.X7f = new Map([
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
        super.AddEvents(), this.ListenForAttributeChanged(ENERGY_ATTR_ID, this.B7f), this.ListenForAttributeChanged(JUMP_ATTR_ID, this.q7f), this.ListenForTagAddOrRemoveChanged(35512583, this.UWi), this.ListenForTagAddOrRemoveChanged(1078757575, this.UWi), this.ListenForTagAddOrRemoveChanged(906443840, this.ajf), this.ListenForTagAddOrRemoveChanged(661078136, this.ajf), this.ListenForTagAddOrRemoveChanged(958328631, this.ajf), this.ListenForTagAddOrRemoveChanged(-922579053, this.eZf), this.ListenForTagAddOrRemoveChanged(-1718607820, this.G7f), this.ListenForTagAddOrRemoveChanged(-1459213240, this.G7f), this.ListenForTagAddOrRemoveChanged(-405886070, this.A9f)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.t3f = new SpecialEnergyBarLinNaiSlot_1.SpecialEnergyBarLinNaiSlot, this.t3f.InitData(this.RoleData, this.Config), (this.t3f.OwnerLogic = this).t3f.ForceHideBottomLine = !0, await this.t3f.InitByActorAsync(this.GetItem(5).GetOwner())
    }
    OnStart() {
        super.OnStart();
        for (let t = 24; t <= 38; t++) this.InitTweenAnim(t);
        this.x7f = 1e3 * (this.TweenAnimPlayer?.GetDuration(30) ?? .3)
    }
    OnBeforeShow() {
        var t;
        super.OnBeforeShow(), this._Oe(!0), this._eg(!0), 0 === this._ii ? (t = this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID) / this.AttributeComponent.GetCurrentValue(PAINT_MAX_ATTR_ID), this.Iig(t)) : (this.O7f(), this.hjf(), this.t9f(0))
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    OnBarPercentChanged() {
        var t = this.PercentMachine.GetCurPercent();
        this.Iig(t)
    }
    _Oe(t = !1) {
        this.TagComponent.HasTag(1078757575) ? this.Owt(1, t) : this.TagComponent.HasTag(35512583) ? this.Owt(2, t) : this.Owt(0, t)
    }
    Owt(t, i = !1) {
        if (t !== this._ii || i) {
            var s = this._ii,
                h = (this._ii = t, this.j7f = 0, this.AttributeComponent.GetCurrentValue(ENERGY_ATTR_ID)),
                e = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID),
                i = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "琳奈能量条改变状态", ["new", t], ["old", s], ["a64", this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID)], ["a62", h], ["a66", this.AttributeComponent.GetCurrentValue(JUMP_ATTR_ID)]), this.TweenAnimPlayer?.StopAll(), 0 === t);
            switch (this.GetArtText(2).SetUIActive(!i), t) {
                case 0:
                    this.D9f = !1;
                    var r = this.AttributeComponent.GetCurrentValue(PAINT_ATTR_ID),
                        a = r / this.AttributeComponent.GetCurrentValue(PAINT_MAX_ATTR_ID);
                    this.GetSlider(6).SetValue(a), this.GetArtText(1).SetText("000"), 2 === s ? (this.PlayTweenAnim(30), 0 < r && (this.V7f = TimerSystem_1.TimerSystem.Delay(() => {
                        this.V7f = void 0, 0 === t && (this.D9f = !0, this.PlayTweenAnim(24))
                    }, this.x7f, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation))) : 0 < r && (this.D9f = !0, this.PlayTweenAnim(24));
                    break;
                case 1:
                    this.W7f.SetCurrent(h / e), this.sjf = !0, this.PlayTweenAnim(25);
                    break;
                case 2:
                    this.W7f.SetCurrent(h / e), this.sjf = !0, this.PlayTweenAnim(0 === s ? 36 : 26)
            }
            this._tg(), this._eg(), this.z7f()
        }
    }
    _eg(t = !1) {
        var i = this.TagComponent?.HasTag(-922579053) ?? !1;
        !t && this.ueg === i || this.PlayTweenAnim(i ? 38 : 37), this.ueg = i
    }
    GetKeyEnable() {
        return 0 === this._ii ? super.GetKeyEnable() : 1 === this._ii || this.TagComponent.HasTag(-405886070) || this.TagComponent.HasTag(-1718607820) || this.TagComponent.HasTag(-1459213240)
    }
    z7f() {
        2 === this._ii ? this.TagComponent.HasTag(-1718607820) || this.TagComponent.HasTag(-1459213240) ? (this.t3f?.SwitchKeyItem(this.wZt[2], !0), this.t3f?.RefreshKeyEnable(!0, !0)) : (this.t3f?.SwitchKeyItem(this.wZt[1], !0), this.t3f?.RefreshKeyEnable(this.TagComponent.HasTag(-405886070), !0)) : (this.t3f?.SwitchKeyItem(this.wZt[0]), 1 === this._ii && this.t3f?.RefreshKeyEnable(!0, !0))
    }
    Iig(t) {
        1 === this._ii && 0 !== t || this.GetSlider(6).SetValue(t), 0 === this._ii && (this.j7f < 1 && 1 <= t ? this.PlayTweenAnim(32) : this.D9f || this.V7f || (this.D9f = !0, this.PlayTweenAnim(24))), this.j7f = t
    }
    hjf() {
        if (this.sjf = !1, 1 === this._ii) {
            var i = this.TagComponent.HasTag(958328631) ? 15090000129 : 15090000104,
                i = BuffById_1.configBuffById.GetConfig(i)?.ModifierMagnitude[0] ?? 0;
            i ? (s = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID), this.W7f.SetSpeed(i / s / ENERGY_DELTA_SEC, !0)) : this.W7f.SetSpeed(14 / ENERGY_DELTA_SEC / 100, !0), this.ljf()
        } else if (2 === this._ii) {
            let t = 0;
            var i = this.TagComponent.HasTag(661078136) || this.bKf,
                s = this.TagComponent.HasTag(906443840);
            i && s ? (this.ljf(), this.W7f.SetSpeed(0)) : i ? t = this.TagComponent.HasTag(958328631) ? 15090000149 : 15090000142 : s ? t = this.TagComponent.HasTag(958328631) ? 15090000148 : 15090000141 : (this.ljf(), this.W7f.SetSpeed(0)), t && ((i = BuffById_1.configBuffById.GetConfig(t)?.ModifierMagnitude[0] ?? 0) ? (s = i / ENERGY_DELTA_SEC / this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID), this.W7f.SetTargetMode(!1), this.W7f.SetSpeed(s)) : this.ljf())
        }
    }
    ljf() {
        var t = this.njf;
        this.W7f.SetTargetMode(!0), this.W7f.ResetTarget(t)
    }
    k7f(t) {
        t /= this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID);
        this.W7f.IsDone() && this.W7f.Restart(), this.njf = t, 1 === this._ii && this.ljf()
    }
    t9f(s) {
        if (0 !== this._ii && (this.sjf && this.hjf(), !this.W7f.IsDone())) {
            var h = this.BuffComponent?.GetTimeScale() ?? 1;
            this.W7f.Tick(.001 * s * h);
            let t = this.W7f.Get(),
                i = (t = MathUtils_1.MathUtils.Clamp(t, 0, 1), MathUtils_1.MathUtils.Lerp(.437, .562, t));
            .562 <= i && (i = .58), this.GetTexture(0).SetFillAmount(i), this.GetTexture(23).SetFillAmount(i), this.Gue.Yaw = MathUtils_1.MathUtils.Lerp(15, -15, t), this.GetItem(18).SetUIRelativeRotation(this.Gue);
            var s = this.AttributeComponent.GetCurrentValue(ENERGY_MAX_ATTR_ID) / 100,
                h = Math.floor(s * t),
                s = (this.GetArtText(1).SetText(h.toString().padStart(3, "0")), this.GetArtText(2).SetText(h.toString()), 1 <= this.njf && this.W7f.IsDone());
            s && 1 === this._ii && this.PlayTweenAnim(31), 1 === this._ii && (t = 1 - t, h = this.PercentMachine.GetCurPercent(), .2 < Math.abs(t - h) && (t = MathUtils_1.MathUtils.Clamp(t, h - .2, h + .2)), this.GetSlider(6).SetValue(t))
        }
    }
    O7f(i) {
        if (i = i ?? this.AttributeComponent.GetCurrentValue(JUMP_ATTR_ID), 2 === this._ii)
            for (let t = 1; t <= 3; t++) t <= i ? 1 !== this.Q7f.get(t) && (this.Q7f.set(t, 1), this.PlayTweenAnim(this.K7f.get(t))) : -1 !== this.Q7f.get(t) && (this.Q7f.set(t, -1), this.PlayTweenAnim(this.X7f.get(t)));
        else
            for (let t = 1; t <= 3; t++) - 1 !== this.Q7f.get(t) && (this.Q7f.set(t, -1), this.PlayTweenAnim(this.X7f.get(t)))
    }
    _tg() {
        this.O7f(), this.GetItem(10)?.SetUIActive(2 === this._ii), this.GetItem(12)?.SetUIActive(2 === this._ii), this.GetItem(14)?.SetUIActive(2 === this._ii)
    }
    Tick(t) {
        super.Tick(t), this.t3f?.Tick(t), this.t9f(t)
    }
    OnBeforeDestroy() {
        this.V7f && (TimerSystem_1.TimerSystem.Remove(this.V7f), this.V7f = void 0), this.RKf && (TimerSystem_1.TimerSystem.Remove(this.RKf), this.RKf = void 0), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarLinNai = SpecialEnergyBarLinNai;
//# sourceMappingURL=SpecialEnergyBarLinNai.js.map