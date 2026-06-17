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
    CharacterAttributeTypes_1 = require(
        "../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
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
        t !== this.Sst && (t > this.Sst && t < 1 ? (this.Sst = t, this.Ist = (t - this.yst) / this.r1t) : (this
            .Sst = t, this.yst = t, this.Ist = 0))
    }
    UpdateSpeed(t = !1) {
        this.Ist = (this.Sst - this.yst) / this.r1t, t && 0 === this.Ist && (this.Ist = .1 * this.r1t)
    }
    Update(t) {
        return 0 !== this.Ist && (this.yst += this.Ist * t, 0 < this.Ist ? this.yst >= this.Sst && (this.yst = this
            .Sst, this.Ist = 0) : this.yst <= this.Sst && (this.yst = this.Sst, this.Ist = 0), !0)
    }
    GetCurPercent() {
        return this.yst
    }
}
exports.ProgressPercentMachine = ProgressPercentMachine;
class CommonBossStateMultiLayerView extends CommonBossStateView_1.CommonBossStateView {
    constructor() {
        super(...arguments), this.YWC = 0, this.zWC = 1, this.JWC = 500, this.j$p = 100, this.ZWC = 100, this
            .eKC = 0, this.tKC = !0, this.iKC = 0, this.rKC = [], this.oKC = [], this.nKC = [], this.zMp = 0,
            this.sKC = 0, this.aKC = 0, this.hKC = new ProgressPercentMachine, this.lKC = 1, this._KC = -1, this
            .yYp = !1, this.uKC = void 0, this.cKC = void 0, this.b$a = !1, this.JMp = !1, this
            .OnBossHeathChanged = (t, s, i) => {
                this.dKC(Math.ceil(s / this.zWC)), this.RefreshHpAndShield(!0)
            }, this.$$p = 0, this.SYp = 0, this.mKC = 0, this.gKC = 0
    }
    GetResourceId() {
        return "UiItem_BossStateMultiLayer_Prefab"
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([40, UE.UISprite], [41, UE.UIItem], [42,
            UE.UIText
        ], [43, UE.UIItem], [44, UE.UIItem])
    }
    OnStart() {
        super.OnStart(), this.uKC = this.GetSprite(40), this.cKC = this.GetText(42), this.ZWC =
            CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_SingleFadeDuration"),
            this.j$p = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "BossHpBarMultiLayer_MinDurationPerSegment"), this.JWC = CommonParamById_1.configCommonParamById
            .GetFloatConfig("BossHpBarMultiLayer_MaxFadeDuration");
        var t, i = CommonParamById_1.configCommonParamById.GetStringArrayConfig("BossHpBarMultiLayer_Colors"),
            s = CommonParamById_1.configCommonParamById.GetStringConfig("BossHpBarMultiLayer_WhiteBar"),
            h = (this.iKC = i.length, this.tKC = 0 < i.length && !i[0].startsWith("/Game/"), UE.Color.FromHex(
                "ffffffff"));
        for (let s = 0; s < i.length; s++) this.tKC ? this.rKC.push(UE.Color.FromHex(i[s])) : (this.uKC
            .SetColor(h), this.SetHpBarColor(h), t = ResourceSystem_1.ResourceSystem.LoadAsync(i[s], UE
                .LGUISpriteData_BaseObject, t => {
                    this.nKC.splice(s, 1), t && t.IsValid() && (this.JMp || (this.oKC[s] = t, 0 === this.nKC
                        .length && 0 !== this.sKC && (this.oKC.reverse(), this.fKC())))
                }), this.nKC[s] = t);
        this.tKC && (this.rKC.reverse(), this.zMp = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE
            .LGUISpriteData_BaseObject, t => {
                this.zMp = 0, t && t.IsValid() && (this.JMp || (this.uKC.SetSprite(t), this.uKC
                    .SetHorizontalStretch(new UE.Vector2D(0, 0)), this.SetHpBarSprite(t), this
                    .fKC()))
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
        this.JMp = !0;
        for (const t of this.nKC) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t);
        (this.nKC.length = 0) < this.zMp && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.zMp), super
            .OnBeforeDestroy()
    }
    DestroyOverride() {
        return !1
    }
    InitAllTweenAnim() {
        super.InitAllTweenAnim(), this.InitTweenAnim(43), this.InitTweenAnim(44)
    }
    Ife() {
        var t = this.GetEntity()
            ?.GetComponent(0),
            s = t?.GetMonsterComponent(),
            i = (s?.LifeMaxCustomizationId ? (i = LifeMaxCustomizationById_1.configLifeMaxCustomizationById
                    .GetConfig(s.LifeMaxCustomizationId), this.zWC = i.SingleTubeLife, this.eKC = i
                    .SingleTubeLife * i.LifeCount, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 96,
                        "Boss多管血条", ["LifeMaxCustomizationId", s?.LifeMaxCustomizationId], ["每管hp", this.zWC])
                    ) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "Boss多管血条:缺少配表id", ["pbDataId",
                    t?.GetPbDataId()
                ], ["serverId", t?.GetCreatureDataId()]), this.CKC(CharacterAttributeTypes_1.EAttributeId
                    .Proto_Life)),
            s = this.CKC(CharacterAttributeTypes_1.EAttributeId.l5n);
        s < this.zWC && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96, "Boss多管血条:分段值大于了最大血值:", ["", this
                .zWC
            ], ["", s]), this.zWC = s), this.sKC = Math.ceil(i / this.zWC), this.aKC = this.sKC, this.fKC(),
            this.RefreshHpAndShield(!1)
    }
    CKC(t) {
        t = this.GetCurrentAttributeValueById(t);
        return 0 < this.eKC && t > this.eKC ? this.eKC : t
    }
    $lt() {
        return this.CKC(CharacterAttributeTypes_1.EAttributeId.Proto_Life) % (this.zWC + .001) / this.zWC
    }
    GetHpAndShieldPercent() {
        if (!this.IsValid()) return [0, 0];
        var t = this.$lt();
        let s = 1;
        var i = this.GetBossShield(),
            h = this.CKC(CharacterAttributeTypes_1.EAttributeId.l5n);
        return [t, s = i <= h ? i / h : s]
    }
    PlayBarAnimation(t) {
        var s;
        1 === this.YWC ? (s = this.aKC < this.sKC ? -1 : 1, super.PlayBarAnimation(-1 == s ? 0 : 1)) : super
            .PlayBarAnimation(t)
    }
    SetBarBufferPercent(t, s) {
        var i;
        1 === this.YWC ? (i = -1 == (this.aKC < this.sKC ? -1 : 1) ? 0 : 1, super.SetBarBufferPercent(Math.max(
            t, i), i)) : super.SetBarBufferPercent(t, s)
    }
    SetHpBarPercent(t) {
        1 !== this.YWC && ((t > this.CurrentBarPercent || this.aKC < this.sKC) && this.pKC(), super
            .SetHpBarPercent(t))
    }
    dKC(t) {
        if (t !== this.aKC) {
            this.aKC = t;
            var s = Math.abs(this.sKC - this.aKC);
            if (1 === this.YWC) {
                var i = Math.max(this.$$p, 0),
                    i = Math.max(Math.floor(s / (i / this.j$p)), 1);
                this.lKC < i && (this.lKC = i)
            } else if (1 < s) {
                this.YWC = 1, this.$$p = this.JWC;
                let t = 0;
                s * this.ZWC > this.JWC ? (this.lKC = Math.max(Math.floor(s / (this.JWC / this.j$p)), 1), t =
                    this.j$p) : (t = this.ZWC, this.lKC = 1);
                var i = this.aKC < this.sKC ? -1 : 1,
                    h = this.CurrentBarPercent;
                this.hKC.SetTargetPercent(-1 == i ? 0 : 1), this.hKC.SetCurrentPercent(h), this.hKC.SetDuration(
                    t * (-1 == i ? h : 1 - h)), this.hKC.UpdateSpeed(!0)
            }
            1 === this.YWC && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96,
                `Boss多管血条:Multi CheckSegment t:${t} n:${s} dt:${this.lKC} cp:` + this.CurrentBarPercent)
        }
    }
    fKC() {
        this.vKC(this.sKC)
    }
    vKC(t) {
        var s = this.aKC < this.sKC ? -1 : 1,
            i = (this.yYp ? this.SYp === s && this.sKC !== t && (this._KC += s, this._KC < 0) && (this._KC =
                this.iKC - 1) : (this.yYp = !0, this._KC = this.iKC - 2), this.SYp = s, this._KC),
            i = i % this.iKC,
            h = i + s < 0 ? this.iKC - 1 : (i + s) % this.iKC;
        this.tKC ? (this.uKC.SetColor(this.rKC[-1 == s ? h : i]), this.SetHpBarColor(this.rKC[-1 == s ? i :
            h])) : (this.oKC[h] && this.oKC[h].IsValid() && (this.uKC.SetSprite(this.oKC[h]), this.uKC
                .SetHorizontalStretch(new UE.Vector2D(0, 0))), this.SetHpBarSprite(this.oKC[i])), this.uKC
            .SetUIActive(1 < t), this.uKC.SetFillAmount(1), 1 === this.YWC ? super.SetHpBarPercent(-1 == s ? 1 :
                0) : super.SetHpBarPercent(this.CurrentBarPercent), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .cKC, "BossPilingActivity_BossHpVesselNum", t), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Battle", 96, `Boss多管血条:管数更新 [${t}] ${s} cur/next:${i}/` + h)
    }
    yKC(t, s) {
        this.mKC !== t && 300 < Time_1.Time.Now - this.gKC && (this.mKC = t, this.gKC = Time_1.Time.Now, this
            .PlayTweenAnim(-1 === s ? 43 : 44))
    }
    pKC() {
        let t = 1;
        1 === this.YWC && (t = this.lKC);
        var s = this.aKC < this.sKC ? -1 : 1;
        let i = this.sKC + t * s; - 1 == s ? i < this.aKC && (i = this.aKC) : i > this.aKC && (i = this.aKC),
            i !== this.sKC && (this.vKC(i), this.yKC(i, s), this.sKC = i)
    }
    SKC(t) {
        var s;
        this.hKC.Update(t) ? (this.$$p -= t, t = this.hKC.GetCurPercent(), super.SetHpBarPercent(t), (-1 == (s =
            this.aKC < this.sKC ? -1 : 1) && t <= 0 || 1 == s && 1 <= t) && (this.pKC(), this.sKC !==
            this.aKC ? (this.hKC.SetTargetPercent(-1 == s ? 0 : 1), this.hKC.SetCurrentPercent(-1 == s ?
                1 : 0), this.hKC.SetDuration(this.j$p)) : (t = this.$lt(), this.hKC.SetTargetPercent(t),
                this.hKC.SetCurrentPercent(-1 == s ? 1 : 0), this.hKC.SetDuration(this.j$p * (-1 == s ?
                    1 - t : t))), this.hKC.UpdateSpeed(!0))) : 1 === this.YWC && (Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Battle", 96, "Boss多管血条:Single"), this.YWC = 0, this.RefreshHpAndShield(!1))
    }
    Tick(t) {
        super.Tick(t), this.SKC(t)
    }
}
exports.CommonBossStateMultiLayerView = CommonBossStateMultiLayerView;
//# sourceMappingURL=CommonBossStateMultiLayerView.js.map
