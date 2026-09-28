"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonBossStateMultiLayerView = exports.ProgressPercentMachine = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
LifeMaxCustomizationById_1 = require("../../../../../Core/Define/ConfigQuery/LifeMaxCustomizationById");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
LguiUtil_1 = require("../../../Util/LguiUtil");
CommonBossStateView_1 = require("./CommonBossStateView");
class ProgressPercentMachine
{
    constructor()
    {
        this.Sst = 0;
        this.yst = 0;
        this.Ist = 0;
        this.r1t = 1
    }
    SetDuration(t)
    {
        this.r1t = Math.max(t, MathUtils_1.MathUtils.SmallNumber)
    }
    SetCurrentPercent(t)
    {
        this.yst = t
    }
    SetTargetPercent(t)
    {
        t !== this.Sst && (t > this.Sst && t < 1 ? (this.Sst = t; this.Ist = (t - this.yst) / this.r1t) : (this.Sst = t; this.yst = t; this.Ist = 0))
    }
    UpdateSpeed(t = !1)
    {
        this.Ist = (this.Sst - this.yst) / this.r1t, t && 0 === this.Ist && (this.Ist = .1 * this.r1t)
    }
    Update(t)
    {
        return 0 !== this.Ist && (this.yst += this.Ist * t, 0 < this.Ist ? this.yst >= this.Sst && (this.yst = this.Sst; this.Ist = 0) : this.yst <= this.Sst && (this.yst = this.Sst; this.Ist = 0), !0)
    }
    GetCurPercent()
    {
        return this.yst
    }
}
exports.ProgressPercentMachine = ProgressPercentMachine;
class CommonBossStateMultiLayerView extends CommonBossStateView_1.CommonBossStateView
{
    constructor()
    {
        super(...arguments);
        this.YWC = 0;
        this.zWC = 1;
        this.JWC = 500;
        this.Q$p = 100;
        this.ZWC = 100;
        this.eKC = 0;
        this.tKC = !0;
        this.iKC = 0;
        this.rKC = [];
        this.oKC = [];
        this.nKC = [];
        this.zMp = 0;
        this.sKC = 0;
        this.aKC = 0;
        this.hKC = new ProgressPercentMachine;
        this.lKC = 1;
        this._KC = -1;
        this.IYp = !1;
        this.uKC = void 0;
        this.cKC = void 0;
        this.b$a = !1;
        this.JMp = !1;
        this.OnBossHeathChanged = (t, i, s) =>
        {
            this.dKC(Math.ceil(i / this.zWC));
            this.RefreshHpAndShield(!0)
        };
        this.X$p = 0;
        this.TYp = 0;
        this.mKC = 0;
        this.gKC = 0
    }
    GetResourceId()
    {
        return "UiItem_BossStateMultiLayer_Prefab"
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([40, UE.UISprite], [41, UE.UIItem], [42, UE.UIText], [43, UE.UIItem], [44, UE.UIItem])
    }
    OnStart()
    {
        super.OnStart();
        this.uKC = this.GetSprite(40);
        this.cKC = this.GetText(42);
        this.ZWC = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_SingleFadeDuration");
        this.Q$p = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_MinDurationPerSegment");
        this.JWC = CommonParamById_1.configCommonParamById.GetFloatConfig("BossHpBarMultiLayer_MaxFadeDuration")
    }
    OnActivate()
    {
        super.OnActivate();
        this.pdy();
        this.Ife()
    }
    OnDeactivate()
    {
        this.b$a = !0;
        this.WeaknessItem?.DisableRecycleItem(), super.OnDeactivate()
    }
    OnAfterHide()
    {
        this.b$a && this.Destroy()
    }
    vdy()
    {
        var t = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 116, "yjjdebug", ["worldLevel", t]);
        var t = (this.GetEntity()?.GetComponent(0))?.GetMonsterComponent();
        return t?.LifeMaxCustomizationId && (t = LifeMaxCustomizationById_1.configLifeMaxCustomizationById.GetConfig(t.LifeMaxCustomizationId)) && 0 < t.CustomColorSet.length ? t.CustomColorSet : CommonParamById_1.configCommonParamById.GetStringArrayConfig("BossHpBarMultiLayer_Colors")
    }
    pdy()
    {
        var t;
        s = this.vdy();
        i = CommonParamById_1.configCommonParamById.GetStringConfig("BossHpBarMultiLayer_WhiteBar");
        e = (this.iKC = s.length; this.tKC = 0 < s.length && !s[0].startsWith("/Game/"), UE.Color.FromHex("ffffffff"));
        for (let i = 0; i < s.length; i++) this.tKC ? this.rKC.push(UE.Color.FromHex(s[i])) : (this.uKC.SetColor(e); this.SetHpBarColor(e); t = ResourceSystem_1.ResourceSystem.LoadAsync(s[i], UE.LGUISpriteData_BaseObject; t =>
        {
            this.nKC.splice(i, 1), t && t.IsValid() && (this.JMp || (this.oKC[i] = t; 0 === this.nKC.length && 0 !== this.sKC && (this.oKC.reverse(); this.fKC())))
        }); this.nKC[i] = t);
        this.tKC && (this.rKC.reverse(); this.zMp = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUISpriteData_BaseObject; t =>
        {
            this.zMp = 0, t && t.IsValid() && (this.JMp || (this.uKC.SetSprite(t); this.uKC.SetHorizontalStretch(new UE.Vector2D(0, 0)); this.SetHpBarSprite(t); this.fKC()))
        }))
    }
    OnBeforeDestroy()
    {
        this.JMp = !0;
        for (const t of this.nKC) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t);
        (this.nKC.length = 0) < this.zMp && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.zMp), super.OnBeforeDestroy()
    }
    DestroyOverride()
    {
        return !1
    }
    InitAllTweenAnim()
    {
        super.InitAllTweenAnim();
        this.InitTweenAnim(43);
        this.InitTweenAnim(44)
    }
    Ife()
    {
        var t = this.GetEntity()?.GetComponent(0);
        i = t?.GetMonsterComponent();
        if (i?.LifeMaxCustomizationId)
        {
            var s = LifeMaxCustomizationById_1.configLifeMaxCustomizationById.GetConfig(i.LifeMaxCustomizationId);
            if (s)
            {
                if (0 === s.LifeCustomType) this.zWC = s.SingleTubeLife;
                this.eKC = s.SingleTubeLife * s.LifeCount;
                else
                {
                    if (1 !== s.LifeCustomType) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 116, "Boss多管血条:非法的血量定制类型 ", ["pbDataId", t?.GetPbDataId()], ["serverId", t?.GetCreatureDataId()], ["LifeMaxCustomizationId", i.LifeMaxCustomizationId], ["LifeCustomType", s.LifeCustomType]));
                    var e = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel - 1;
                    if (s.LifeCountAttr.length <= e || s.SingleTubeLifeArr.length <= e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 116, "Boss多管血条:血量定制类型 1, 血量信息数组长度不合法", ["pbDataId", t?.GetPbDataId()], ["serverId", t?.GetCreatureDataId()], ["LifeMaxCustomizationId", i.LifeMaxCustomizationId]));
                    this.zWC = s.SingleTubeLifeArr[e];
                    this.eKC = s.SingleTubeLifeArr[e] * s.LifeCountAttr[e]
                }
                s = this.CKC(CharacterAttributeTypes_1.EAttributeId.Proto_Life);
                e = this.CKC(CharacterAttributeTypes_1.EAttributeId.l5n);
                e < this.zWC && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 98, "Boss多管血条:分段值大于了最大血值:", ["";
this.zWC], ["", e]); this.zWC = e);
                this.sKC = Math.ceil(s / this.zWC);
                this.aKC = this.sKC;
                this.fKC();
                this.RefreshHpAndShield(!1)
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 98, "Boss多管血条:id没有对应配置 ", ["pbDataId", t?.GetPbDataId()], ["serverId", t?.GetCreatureDataId()], ["LifeMaxCustomizationId", i.LifeMaxCustomizationId])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 98, "Boss多管血条:缺少配表id", ["pbDataId", t?.GetPbDataId()], ["serverId", t?.GetCreatureDataId()])
    }
    CKC(t)
    {
        t = this.GetCurrentAttributeValueById(t);
        return 0 < this.eKC && t > this.eKC ? this.eKC : t
    }
    $lt()
    {
        return this.CKC(CharacterAttributeTypes_1.EAttributeId.Proto_Life) % (this.zWC + .001) / this.zWC
    }
    GetHpAndShieldPercent()
    {
        if (!this.IsValid()) return [0, 0];
        var t = this.$lt();
        let i = 1;
        var s = this.GetBossShield();
        e = this.CKC(CharacterAttributeTypes_1.EAttributeId.l5n);
        return [t;
i = s <= e ? s / e : i]
    }
    PlayBarAnimation(t)
    {
        var i;
        1 === this.YWC ? (i = this.aKC < this.sKC ? -1 : 1, super.PlayBarAnimation(-1 == i ? 0 : 1)) : super.PlayBarAnimation(t)
    }
    SetBarBufferPercent(t, i)
    {
        var s;
        1 === this.YWC ? (s = -1 == (this.aKC < this.sKC ? -1 : 1) ? 0 : 1; super.SetBarBufferPercent(Math.max(t, s), s)) : super.SetBarBufferPercent(t, i)
    }
    SetHpBarPercent(t)
    {
        1 !== this.YWC && ((t > this.CurrentBarPercent || this.aKC < this.sKC) && this.pKC(); super.SetHpBarPercent(t))
    }
    dKC(t)
    {
        if (t !== this.aKC)
        {
            this.aKC = t;
            var i = Math.abs(this.sKC - this.aKC);
            if (1 === this.YWC)
            {
                var s = Math.max(this.X$p, 0);
                s = Math.max(Math.floor(i / (s / this.Q$p)), 1);
                this.lKC < s && (this.lKC = s)
            }
            else if (1 < i)
            {
                this.YWC = 1;
                this.X$p = this.JWC;
                let t = 0;
                i * this.ZWC > this.JWC ? (this.lKC = Math.max(Math.floor(i / (this.JWC / this.Q$p)), 1); t = this.Q$p) : (t = this.ZWC; this.lKC = 1);
                var s = this.aKC < this.sKC ? -1 : 1;
                e = this.CurrentBarPercent;
                this.hKC.SetTargetPercent(-1 == s ? 0 : 1);
                this.hKC.SetCurrentPercent(e);
                this.hKC.SetDuration(t * (-1 == s ? e : 1 - e));
                this.hKC.UpdateSpeed(!0)
            }
            1 === this.YWC && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 98, `Boss多管血条:Multi CheckSegment t:${t} n:${i} dt:${this.lKC} cp:` + this.CurrentBarPercent)
        }
    }
    fKC()
    {
        this.vKC(this.sKC)
    }
    vKC(t)
    {
        var i = this.aKC < this.sKC ? -1 : 1;
        s = (this.IYp ? this.TYp === i && this.sKC !== t && (this._KC += i; this._KC < 0) && (this._KC = this.iKC - 1) : (this.IYp = !0; this._KC = this.iKC - 2); this.TYp = i; this._KC);
        s = s % this.iKC;
        e = s + i < 0 ? this.iKC - 1 : (s + i) % this.iKC;
        this.tKC ? (this.uKC.SetColor(this.rKC[-1 == i ? e : s]); this.SetHpBarColor(this.rKC[-1 == i ? s : e])) : (this.oKC[e] && this.oKC[e].IsValid() && (this.uKC.SetSprite(this.oKC[e]); this.uKC.SetHorizontalStretch(new UE.Vector2D(0, 0))); this.SetHpBarSprite(this.oKC[s]));
        this.uKC.SetUIActive(1 < t);
        this.uKC.SetFillAmount(1);
        1 === this.YWC ? super.SetHpBarPercent(-1 == i ? 1 : 0) : super.SetHpBarPercent(this.CurrentBarPercent), LguiUtil_1.LguiUtil.SetLocalTextNew(this.cKC, "BossPilingActivity_BossHpVesselNum", t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 98, `Boss多管血条:管数更新 [${t}] ${i} cur/next:${s}/` + e)
    }
    yKC(t, i)
    {
        this.mKC !== t && 300 < Time_1.Time.Now - this.gKC && (this.mKC = t; this.gKC = Time_1.Time.Now; this.PlayTweenAnim(-1 === i ? 43 : 44))
    }
    pKC()
    {
        let t = 1;
        1 === this.YWC && (t = this.lKC);
        var i = this.aKC < this.sKC ? -1 : 1;
        let s = this.sKC + t * i; -
        1 == i ? s < this.aKC && (s = this.aKC) : s > this.aKC && (s = this.aKC), s !== this.sKC && (this.vKC(s); this.yKC(s, i); this.sKC = s)
    }
    SKC(t)
    {
        var i;
        this.hKC.Update(t) ? (this.X$p -= t; t = this.hKC.GetCurPercent(); super.SetHpBarPercent(t), (-1 == (i = this.aKC < this.sKC ? -1 : 1) && t <= 0 || 1 == i && 1 <= t) && (this.pKC(); this.sKC !== this.aKC ? (this.hKC.SetTargetPercent(-1 == i ? 0 : 1); this.hKC.SetCurrentPercent(-1 == i ? 1 : 0); this.hKC.SetDuration(this.Q$p)) : (t = this.$lt(); this.hKC.SetTargetPercent(t); this.hKC.SetCurrentPercent(-1 == i ? 1 : 0); this.hKC.SetDuration(this.Q$p * (-1 == i ? 1 - t : t))); this.hKC.UpdateSpeed(!0))) : 1 === this.YWC && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 98, "Boss多管血条:Single"); this.YWC = 0; this.RefreshHpAndShield(!1))
    }
    Tick(t)
    {
        super.Tick(t);
        this.SKC(t)
    }
}
exports.CommonBossStateMultiLayerView = CommonBossStateMultiLayerView;
//# sourceMappingURL=CommonBossStateMultiLayerView.js.map
