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
    UpdateSpeed() {
        this.Ist = (this.Sst - this.yst) / this.r1t
    }
    Update(t) {
        return 0 !== this.Ist && (this.yst += this.Ist * t, this.yst >= this.Sst && (this.yst = this.Sst, this.Ist = 0), !0)
    }
    GetCurPercent() {
        return this.yst
    }
}
exports.ProgressPercentMachine = ProgressPercentMachine;
class CommonBossStateMultiLayerView extends CommonBossStateView_1.CommonBossStateView {
    constructor() {
        super(...arguments), this.e7C = 0, this.t7C = 1, this.i7C = 500, this.r7C = 100, this.o7C = 0, this.n7C = !0, this.s7C = 0, this.a7C = [], this.h7C = [], this.l7C = [], this._7C = 0, this.u7C = 0, this.c7C = new ProgressPercentMachine, this.d7C = 1, this.m7C = 0, this.g7C = void 0, this.f7C = void 0, this.b$a = !1, this.OnBossHeathChanged = (t, i, s) => {
            this.C7C(Math.ceil(i / this.t7C)), this.RefreshHpAndShield(!0)
        }, this.p7C = 0, this.v7C = 0
    }
    GetResourceId() {
        return "UiItem_BossStateMultiLayer_Prefab"
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([40, UE.UISprite], [41, UE.UIItem], [42, UE.UIText], [43, UE.UIItem])
    }
    OnStart() {
        super.OnStart(), this.r7C = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_SingleFadeDuration"), this.i7C = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_MaxFadeDuration");
        var t, s = CommonParamById_1.configCommonParamById.GetStringArrayConfig("BossHpBarMultiLayer_Colors");
        this.s7C = s.length, this.n7C = 0 < s.length && !s[0].startsWith("/Game/");
        for (let i = 0; i < s.length; i++) this.n7C ? this.a7C.push(UE.Color.FromHex(s[i])) : (t = ResourceSystem_1.ResourceSystem.LoadAsync(s[i], UE.LGUISpriteData_BaseObject, t => {
            this.l7C.splice(i, 1), t && t.IsValid() && (this.h7C[i] = t, 0 === this.l7C.length) && 0 !== this._7C && this.y7C()
        }), this.l7C[i] = t);
        this.g7C = this.GetSprite(40), this.f7C = this.GetText(42)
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
        for (const t of this.l7C) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t);
        this.l7C.length = 0, super.OnBeforeDestroy()
    }
    DestroyOverride() {
        return !1
    }
    InitAllTweenAnim() {
        super.InitAllTweenAnim(), this.InitTweenAnim(43)
    }
    Ife() {
        var t = this.GetEntity()?.GetComponent(0),
            i = t?.GetMonsterComponent(),
            s = (i?.LifeMaxCustomizationId ? (s = LifeMaxCustomizationById_1.configLifeMaxCustomizationById.GetConfig(i.LifeMaxCustomizationId), this.t7C = s.SingleTubeLife, this.o7C = s.SingleTubeLife * s.LifeCount, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 96, "Boss多管血条", ["LifeMaxCustomizationId", i?.LifeMaxCustomizationId], ["每管hp", this.t7C])) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "Boss多管血条:缺少配表id", ["pbDataId", t?.GetPbDataId()], ["serverId", t?.GetCreatureDataId()]), this.S7C(CharacterAttributeTypes_1.EAttributeId.Proto_Life)),
            i = this.S7C(CharacterAttributeTypes_1.EAttributeId.l5n);
        i < this.t7C && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96, "Boss多管血条:分段值大于了最大血值:", ["", this.t7C], ["", i]), this.t7C = i), this._7C = Math.ceil(s / this.t7C), this.u7C = this._7C, this.y7C(), this.RefreshHpAndShield(!1)
    }
    S7C(t) {
        t = this.GetCurrentAttributeValueById(t);
        return 0 < this.o7C && t > this.o7C ? this.o7C : t
    }
    $lt() {
        return this.S7C(CharacterAttributeTypes_1.EAttributeId.Proto_Life) % this.t7C / this.t7C
    }
    GetHpAndShieldPercent() {
        if (!this.IsValid()) return [0, 0];
        var t = this.$lt();
        let i = 1;
        var s = this.GetBossShield(),
            e = this.S7C(CharacterAttributeTypes_1.EAttributeId.l5n);
        return [t, i = s <= e ? s / e : i]
    }
    SetHpBarPercent(t) {
        1 !== this.e7C && ((t > this.CurrentBarPercent || this.u7C < this._7C) && this.M7C(), super.SetHpBarPercent(t))
    }
    C7C(t) {
        t !== this.u7C && (1 === this.e7C ? (this.c7C.SetCurrentPercent(this.$lt()), this.c7C.SetTargetPercent(1), this.c7C.UpdateSpeed()) : (this.u7C = t, 1 < (t = this._7C - this.u7C) && (this.e7C = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss多管血条:Multi"), t * this.r7C > this.i7C ? (this.c7C.SetDuration(this.i7C / t), this.d7C = Math.max(Math.floor(t / (this.i7C / this.r7C)), 1)) : (this.c7C.SetDuration(this.r7C), this.d7C = 1), this.c7C.SetCurrentPercent(this.CurrentBarPercent), this.c7C.SetTargetPercent(1), this.c7C.UpdateSpeed())))
    }
    y7C() {
        this.E7C(this._7C)
    }
    E7C(t) {
        0 === this.m7C && (this.m7C = t % this.s7C);
        var i = ++this.m7C,
            s = i % this.s7C,
            i = (1 + i) % this.s7C;
        this.n7C ? (this.g7C.SetColor(this.a7C[i]), this.SetHpBarColor(this.a7C[s])) : (this.h7C[i] && this.h7C[i].IsValid() && (this.g7C.SetSprite(this.h7C[i]), this.g7C.SetHorizontalStretch(new UE.Vector2D(0, 0))), this.SetHpBarSprite(this.h7C[s])), this.g7C.SetUIActive(1 < t), this.g7C.SetFillAmount(1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.f7C, "BossPilingActivity_BossHpVesselNum", t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, `Boss多管血条:管数更新 [${t}] nextIdx:` + i)
    }
    I7C(t) {
        this.p7C !== t && 300 < Time_1.Time.Now - this.v7C && (this.p7C = t, this.v7C = Time_1.Time.Now, this.PlayTweenAnim(43))
    }
    M7C() {
        let t = 1,
            i = (1 === this.e7C && (t = this.d7C), this._7C - t);
        (i = i < this.u7C ? this.u7C : i) !== this._7C && (this.E7C(i), this.I7C(i), this._7C = i)
    }
    T7C(t) {
        this.c7C.Update(t) ? (t = this.c7C.GetCurPercent(), super.SetHpBarPercent(1 - t), 1 <= t && (this.M7C(), this._7C > this.u7C ? (this.c7C.SetCurrentPercent(0), this.c7C.SetTargetPercent(1), this.c7C.UpdateSpeed()) : (this.e7C = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss多管血条:Single"), this.RefreshHpAndShield(!1)))) : 1 === this.e7C && (this.e7C = 0)
    }
    Tick(t) {
        super.Tick(t), this.T7C(t)
    }
}
exports.CommonBossStateMultiLayerView = CommonBossStateMultiLayerView;
//# sourceMappingURL=CommonBossStateMultiLayerView.js.map