"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonBossStateMultiLayerView = exports.ProgressPercentMachine = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    LifeMaxCustomizationById_1 = require("../../../../../Core/Define/ConfigQuery/LifeMaxCustomizationById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CharacterAttributeTypes_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CommonBossStateView_1 = require("./CommonBossStateView");
class ProgressPercentMachine {
    constructor() {
        this.Sst = 0, this.yst = 0, this.Ist = 0, this.r1t = 1
    }
    SetDuration(t) {
        this.r1t = Math.max(t, MathUtils_1.MathUtils.SmallNumber)
    }
    SetCurrentPercent(t) {
        this.yst = t
    }
    SetTargetPercent(t) {
        t !== this.Sst && (t > this.Sst && t < 1 ? (this.Sst = t, this.Ist = (t - this.yst) / this.r1t) : (this.Sst = t, this.yst = t, this.Ist = 0))
    }
    UpdateSpeed(t = !1) {
        this.Ist = (this.Sst - this.yst) / this.r1t, t && 0 === this.Ist && (this.Ist = .1 * this.r1t)
    }
    Update(t) {
        return 0 !== this.Ist && (this.yst += this.Ist * t, 0 < this.Ist ? this.yst >= this.Sst && (this.yst = this.Sst, this.Ist = 0) : this.yst <= this.Sst && (this.yst = this.Sst, this.Ist = 0), !0)
    }
    GetCurPercent() {
        return this.yst
    }
}
exports.ProgressPercentMachine = ProgressPercentMachine;
class CommonBossStateMultiLayerView extends CommonBossStateView_1.CommonBossStateView {
    constructor() {
        super(...arguments), this.e7C = 0, this.t7C = 1, this.i7C = 500, this.ICp = 100, this.r7C = 100, this.o7C = 0, this.n7C = !0, this.s7C = 0, this.a7C = [], this.h7C = [], this.l7C = [], this.k1p = 0, this._7C = 0, this.u7C = 0, this.c7C = new ProgressPercentMachine, this.d7C = 1, this.m7C = -1, this.kpp = !1, this.g7C = void 0, this.f7C = void 0, this.b$a = !1, this.q1p = !1, this.OnBossHeathChanged = (t, s, i) => {
            this.C7C(Math.ceil(s / this.t7C)), this.RefreshHpAndShield(!0)
        }, this.TCp = 0, this.qpp = 0, this.p7C = 0, this.v7C = 0
    }
    GetResourceId() {
        return "UiItem_BossStateMultiLayer_Prefab"
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([40, UE.UISprite], [41, UE.UIItem], [42, UE.UIText], [43, UE.UIItem], [44, UE.UIItem])
    }
    OnStart() {
        super.OnStart(), this.g7C = this.GetSprite(40), this.f7C = this.GetText(42), this.r7C = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_SingleFadeDuration"), this.ICp = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_MinDurationPerSegment"), this.i7C = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_MaxFadeDuration");
        var t, i = CommonParamById_1.configCommonParamById.GetStringArrayConfig("BossHpBarMultiLayer_Colors"),
            s = CommonParamById_1.configCommonParamById.GetStringConfig("BossHpBarMultiLayer_WhiteBar"),
            h = (this.s7C = i.length, this.n7C = 0 < i.length && !i[0].startsWith("/Game/"), UE.Color.FromHex("ffffffff"));
        for (let s = 0; s < i.length; s++) this.n7C ? this.a7C.push(UE.Color.FromHex(i[s])) : (this.g7C.SetColor(h), this.SetHpBarColor(h), t = ResourceSystem_1.ResourceSystem.LoadAsync(i[s], UE.LGUISpriteData_BaseObject, t => {
            this.l7C.splice(s, 1), t && t.IsValid() && (this.q1p || (this.h7C[s] = t, 0 === this.l7C.length && 0 !== this._7C && (this.h7C.reverse(), this.y7C())))
        }), this.l7C[s] = t);
        this.n7C && (this.a7C.reverse(), this.k1p = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.LGUISpriteData_BaseObject, t => {
            this.k1p = 0, t && t.IsValid() && (this.q1p || (this.g7C.SetSprite(t), this.g7C.SetHorizontalStretch(new UE.Vector2D(0, 0)), this.SetHpBarSprite(t), this.y7C()))
        }))
    }
    OnActivate() {
        super.OnActivate(), this.Ife()
    }
    OnDeactivate() {
        this.b$a = !0, this.WeaknessItem?.DisableRecycleItem(), super.OnDeactivate()
    }
    OnAfterHide() {
        this.b$a && this.Destroy()
    }
    OnBeforeDestroy() {
        this.q1p = !0;
        for (const t of this.l7C) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t);
        (this.l7C.length = 0) < this.k1p && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.k1p), super.OnBeforeDestroy()
    }
    DestroyOverride() {
        return !1
    }
    InitAllTweenAnim() {
        super.InitAllTweenAnim(), this.InitTweenAnim(43), this.InitTweenAnim(44)
    }
    Ife() {
        var t = this.GetEntity()?.GetComponent(0),
            s = t?.GetMonsterComponent(),
            i = (s?.LifeMaxCustomizationId ? (i = LifeMaxCustomizationById_1.configLifeMaxCustomizationById.GetConfig(s.LifeMaxCustomizationId), this.t7C = i.SingleTubeLife, this.o7C = i.SingleTubeLife * i.LifeCount, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 96, "Boss多管血条", ["LifeMaxCustomizationId", s?.LifeMaxCustomizationId], ["每管hp", this.t7C])) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "Boss多管血条:缺少配表id", ["pbDataId", t?.GetPbDataId()], ["serverId", t?.GetCreatureDataId()]), this.S7C(CharacterAttributeTypes_1.EAttributeId.Proto_Life)),
            s = this.S7C(CharacterAttributeTypes_1.EAttributeId.l5n);
        s < this.t7C && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96, "Boss多管血条:分段值大于了最大血值:", ["", this.t7C], ["", s]), this.t7C = s), this._7C = Math.ceil(i / this.t7C), this.u7C = this._7C, this.y7C(), this.RefreshHpAndShield(!1)
    }
    S7C(t) {
        t = this.GetCurrentAttributeValueById(t);
        return 0 < this.o7C && t > this.o7C ? this.o7C : t
    }
    $lt() {
        return this.S7C(CharacterAttributeTypes_1.EAttributeId.Proto_Life) % (this.t7C + .001) / this.t7C
    }
    GetHpAndShieldPercent() {
        if (!this.IsValid()) return [0, 0];
        var t = this.$lt();
        let s = 1;
        var i = this.GetBossShield(),
            h = this.S7C(CharacterAttributeTypes_1.EAttributeId.l5n);
        return [t, s = i <= h ? i / h : s]
    }
    PlayBarAnimation(t) {
        var s;
        1 === this.e7C ? (s = this.u7C < this._7C ? -1 : 1, super.PlayBarAnimation(-1 == s ? 0 : 1)) : super.PlayBarAnimation(t)
    }
    SetBarBufferPercent(t, s) {
        var i;
        1 === this.e7C ? (i = -1 == (this.u7C < this._7C ? -1 : 1) ? 0 : 1, super.SetBarBufferPercent(Math.max(t, i), i)) : super.SetBarBufferPercent(t, s)
    }
    SetHpBarPercent(t) {
        1 !== this.e7C && ((t > this.CurrentBarPercent || this.u7C < this._7C) && this.M7C(), super.SetHpBarPercent(t))
    }
    C7C(t) {
        if (t !== this.u7C) {
            this.u7C = t;
            var s = Math.abs(this._7C - this.u7C);
            if (1 === this.e7C) {
                var i = Math.max(this.TCp, 0),
                    i = Math.max(Math.floor(s / (i / this.ICp)), 1);
                this.d7C < i && (this.d7C = i)
            } else if (1 < s) {
                this.e7C = 1, this.TCp = this.i7C;
                let t = 0;
                s * this.r7C > this.i7C ? (this.d7C = Math.max(Math.floor(s / (this.i7C / this.ICp)), 1), t = this.ICp) : (t = this.r7C, this.d7C = 1);
                var i = this.u7C < this._7C ? -1 : 1,
                    h = this.CurrentBarPercent;
                this.c7C.SetTargetPercent(-1 == i ? 0 : 1), this.c7C.SetCurrentPercent(h), this.c7C.SetDuration(t * (-1 == i ? h : 1 - h)), this.c7C.UpdateSpeed(!0)
            }
            1 === this.e7C && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, `Boss多管血条:Multi CheckSegment t:${t} n:${s} dt:${this.d7C} cp:` + this.CurrentBarPercent)
        }
    }
    y7C() {
        this.E7C(this._7C)
    }
    E7C(t) {
        var s = this.u7C < this._7C ? -1 : 1,
            i = (this.kpp ? this.qpp === s && this._7C !== t && (this.m7C += s, this.m7C < 0) && (this.m7C = this.s7C - 1) : (this.kpp = !0, this.m7C = this.s7C - 2), this.qpp = s, this.m7C),
            i = i % this.s7C,
            h = i + s < 0 ? this.s7C - 1 : (i + s) % this.s7C;
        this.n7C ? (this.g7C.SetColor(this.a7C[-1 == s ? h : i]), this.SetHpBarColor(this.a7C[-1 == s ? i : h])) : (this.h7C[h] && this.h7C[h].IsValid() && (this.g7C.SetSprite(this.h7C[h]), this.g7C.SetHorizontalStretch(new UE.Vector2D(0, 0))), this.SetHpBarSprite(this.h7C[i])), this.g7C.SetUIActive(1 < t), this.g7C.SetFillAmount(1), 1 === this.e7C ? super.SetHpBarPercent(-1 == s ? 1 : 0) : super.SetHpBarPercent(this.CurrentBarPercent), LguiUtil_1.LguiUtil.SetLocalTextNew(this.f7C, "BossPilingActivity_BossHpVesselNum", t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, `Boss多管血条:管数更新 [${t}] ${s} cur/next:${i}/` + h)
    }
    I7C(t, s) {
        this.p7C !== t && 300 < Time_1.Time.Now - this.v7C && (this.p7C = t, this.v7C = Time_1.Time.Now, this.PlayTweenAnim(-1 === s ? 43 : 44))
    }
    M7C() {
        let t = 1;
        1 === this.e7C && (t = this.d7C);
        var s = this.u7C < this._7C ? -1 : 1;
        let i = this._7C + t * s; - 1 == s ? i < this.u7C && (i = this.u7C) : i > this.u7C && (i = this.u7C), i !== this._7C && (this.E7C(i), this.I7C(i, s), this._7C = i)
    }
    T7C(t) {
        var s;
        this.c7C.Update(t) ? (this.TCp -= t, t = this.c7C.GetCurPercent(), super.SetHpBarPercent(t), (-1 == (s = this.u7C < this._7C ? -1 : 1) && t <= 0 || 1 == s && 1 <= t) && (this.M7C(), this._7C !== this.u7C ? (this.c7C.SetTargetPercent(-1 == s ? 0 : 1), this.c7C.SetCurrentPercent(-1 == s ? 1 : 0), this.c7C.SetDuration(this.ICp)) : (t = this.$lt(), this.c7C.SetTargetPercent(t), this.c7C.SetCurrentPercent(-1 == s ? 1 : 0), this.c7C.SetDuration(this.ICp * (-1 == s ? 1 - t : t))), this.c7C.UpdateSpeed(!0))) : 1 === this.e7C && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss多管血条:Single"), this.e7C = 0, this.RefreshHpAndShield(!1))
    }
    Tick(t) {
        super.Tick(t), this.T7C(t)
    }
}
exports.CommonBossStateMultiLayerView = CommonBossStateMultiLayerView;
//# sourceMappingURL=CommonBossStateMultiLayerView.js.map