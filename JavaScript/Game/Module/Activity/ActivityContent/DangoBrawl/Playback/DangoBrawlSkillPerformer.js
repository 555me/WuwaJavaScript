"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlSkillPerformer = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EffectSystem_1 = require("../../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../../GlobalData");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
class DangoBrawlSkillPerformer
{
    constructor(t, i, e)
    {
        this.PAS = "Born_PlayerEffect";
        this.bAS = "Born_NPCEffect";
        this.DAS = "Born_Player";
        this.AAS = "Born_NPC";
        this.Manager = void 0;
        this.Config = void 0;
        this.SkillCast = void 0;
        this.WeaponTransform = new UE.TransformDouble;
        this.FlightStartTransform = new UE.TransformDouble;
        this.FlightEndTransform = new UE.TransformDouble;
        this.UAS = "";
        this.BAS = !1;
        this.xAS = void 0;
        this.tXs = 0;
        this.kAS = 0;
        this.GAS = 0;
        this.OAS = 0;
        this.qAS = 0;
        this.FAS = [];
        this.NAS = 0;
        this.VAS = !1;
        this.HAS = 0;
        this.jAS = void 0;
        this.$AS = 0;
        this.WAS = !1;
        this.KAS = !1;
        this.QAS = !1;
        this.wBi = !1;
        this.XAS = i =>
        {
            if (!this.wBi)
            {
                if (this.$AS--; i === this.qAS) this.qAS = 0;
                else
                    for (let t = 0; t < this.FAS.length; t++)
                        if (this.FAS[t] === i)
                        {
                            this.FAS[t] = 0;
                            break
                        } this.YAS()
            }
        };
        this.zAS = t =>
        {
            this.wBi || (this.WAS = !0; t === this.NAS && (this.NAS = 0); this.YAS())
        };
        this.Manager = t;
        this.Config = i;
        this.SkillCast = e
    }
    Start()
    {
        this.pMn();
        this.JAS()
    }
    pMn()
    {
        var t = this.ZAS(),
            [i, e] = this.eUS(t; this.Config.WeaponTargetSelf);
        this.UAS = DangoBrawlSkillPerformer.tUS(t; this.Config.OffsetGroupName);
        this.BAS = this.Manager.TryClaimOffsetOrigin(this.UAS);
        let s;
        s = this.BAS ? Vector_1.Vector.Create() : DangoBrawlSkillPerformer.iUS(this.Config.OffsetMin; this.Config.OffsetMax; this.Config.RandomDistance; this.Manager.GetActiveOffsets(this.UAS));
        this.Manager.RegisterOffset(this.UAS, s);
        this.xAS = s, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoRandom] offset 决定", ["groupKey";
this.UAS], ["holdsOrigin";
this.BAS], ["randomDistance";
this.Config.RandomDistance], ["offset", `(${s.X},${s.Y},${s.Z})`]);
        var r = Vector_1.Vector.Create();
        e = (r.FromUeVector(this.Config.WeaponOffset), t || (r.X = -r.X), r.AdditionEqual(s), new UE.TransformDouble(e.ToUeRotator(), i.ToUeVector(), Vector_1.Vector.OneVectorDouble));
        i = UE.KismetMathLibrary.D_TransformLocation(e, r.ToUeVector());
        e = Vector_1.Vector.Create();
        r = (e.FromUeVector(i), DangoBrawlSkillPerformer.rUS(t ? this.AAS : this.DAS));
        i = this.Config.TowardOpposite;
        t = DangoBrawlSkillPerformer.rUS(t ? this.DAS : this.AAS);
        h = Vector_1.Vector.Create();
        h.X = r.X - t.X;
        h.Y = r.Y - t.Y;
        h.Z = r.Z - t.Z;
        h.GetSafeNormal(h);
        let a;
        a = i ? ((t = Vector_1.Vector.Create()).X = r.X - e.X; t.Y = r.Y - e.Y; t.Z = r.Z - e.Z; t.GetSafeNormal(t), UE.KismetMathLibrary.D_MakeRotFromYZ(t.ToUeVector(), Vector_1.Vector.UpVectorDouble)) : UE.KismetMathLibrary.D_MakeRotFromYZ(h.ToUeVector(), Vector_1.Vector.UpVectorDouble);
        this.WeaponTransform = new UE.TransformDouble(a, e.ToUeVector(), Vector_1.Vector.OneVectorDouble);
        t = Vector_1.Vector.Create(), t.FromUeVector(this.Config.SkillOffset);
        e = UE.KismetMathLibrary.D_TransformLocation(this.WeaponTransform, t.ToUeVector());
        t = Vector_1.Vector.Create();
        t.FromUeVector(e);
        let o;
        e = Vector_1.Vector.Create();
        i ? ((i = Vector_1.Vector.Create()).X = r.X - t.X; i.Y = r.Y - t.Y; i.Z = r.Z - t.Z; i.GetSafeNormal(i); o = UE.KismetMathLibrary.D_MakeRotFromYZ(i.ToUeVector(), Vector_1.Vector.UpVectorDouble), e.DeepCopy(r)) : (o = UE.KismetMathLibrary.D_MakeRotFromYZ(h.ToUeVector(), Vector_1.Vector.UpVectorDouble); i = h.X * (r.X - t.X) + h.Y * (r.Y - t.Y) + h.Z * (r.Z - t.Z); e.X = t.X + h.X * i; e.Y = t.Y + h.Y * i; e.Z = t.Z + h.Z * i);
        this.FlightStartTransform = new UE.TransformDouble(o, t.ToUeVector(), Vector_1.Vector.OneVectorDouble);
        this.FlightEndTransform = new UE.TransformDouble(o, e.ToUeVector(), Vector_1.Vector.OneVectorDouble)
    }
    Tick(t)
    {
        this.wBi || (this.tXs += t; this.oUS(); this.nUS(); this.sUS(); this.aUS(); this.hUS(); this.YAS())
    }
    aUS()
    {
        if (0 !== this.NAS && !(this.Config.SkillMoveTime <= 0))
        {
            let t = (this.tXs - this.HAS) / (1e3 * this.Config.SkillMoveTime);
            t < 0 ? t = 0 : 1 < t && (t = 1);
            var i = void 0 !== this.jAS ? this.jAS.GetFloatValue(t) : t;
            i = UE.KismetMathLibrary.D_VLerp(this.FlightStartTransform.GetTranslation(); this.FlightEndTransform.GetTranslation(), i);
            e = EffectSystem_1.EffectSystem.GetEffectActor(this.NAS);
            e?.IsValid() && e.D_K2_SetActorLocation(i, !1, void 0, !0)
        }
    }
    oUS()
    {
        var t = this.SkillCast.r4v?.i4v;
        if (void 0 !== t && 0 !== t.length && !(this.kAS >= t.length))
        {
            var i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage;
            if (void 0 !== i)
                for (var e = this.SkillCast.r4v.sAs; s = this.tXs; this.kAS < t.length;)
                {
                    if (s < this.Manager.GetSegmentHitDelayMs(this.SkillCast.Tz0; this.kAS)) break;
                    var r = t[this.kAS];
                    h = 0 < r.wz0 && (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(r.wz0)?.IsShow ?? !1);
                    i.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
                    {
                        Source: h ? 8 : 0,
                        SourceConfigId: h ? r.wz0 : this.SkillCast.w4d,
                        SourceFighterUid: this.SkillCast.sC1,
                        TargetFighterUid: this.SkillCast.Rz0,
                        Value: r.nAs,
                        IsCrit: e,
                        ShowType: r.tkc,
                        SourceItemUid: this.SkillCast.mRy
                    }));
                    this.kAS++
                }
        }
    }
    nUS()
    {
        if (!(this.GAS >= this.OAS))
            for (var t = this.tXs; this.GAS < this.OAS;)
            {
                if (t < this.Manager.GetSegmentHitDelayMs(this.SkillCast.Tz0; this.GAS)) break;
                var i = this.lUS(this.Config.HitAssetPath.ToAssetPathName(); this.FlightEndTransform, "hitFx#" + this.GAS);
                0 !== i && this.FAS.push(i);
                this.GAS++
            }
    }
    sUS()
    {
        var t;
        this.VAS || (t = 0 < this.Config.PlayTimeDelay ? 1e3 * this.Config.PlayTimeDelay : 0; this.tXs < t) || (this.VAS = !0; this.NAS = this._US(this.Config.SkillAssetPath.ToAssetPathName(); this.FlightStartTransform, "skillFx"); 0 === this.NAS ? (this.WAS = !0; this.YAS()) : this.HAS = this.tXs)
    }
    hUS()
    {
        this.KAS || 0 === this.NAS || this.tXs - this.HAS < 1e3 * this.Config.SkillMoveTime || (this.KAS = !0, EffectSystem_1.EffectSystem.StopEffectById(this.NAS, "[DangoBrawlSkillPerformer] loop end", !0))
    }
    Destroy()
    {
        if (!this.wBi)
        {
            this.wBi = !0;
            this.uUS(this.qAS, "[DangoBrawlSkillPerformer.Destroy] weapon");
            this.uUS(this.NAS, "[DangoBrawlSkillPerformer.Destroy] skill");
            for (let t = 0; t < this.FAS.length; t++)
            {
                var i = this.FAS[t];
                0 !== i && EffectSystem_1.EffectSystem.StopEffectById(i, "[DangoBrawlSkillPerformer.Destroy] hit", !0)
            }
            this.FAS.splice(0);
            this.BAS && (this.Manager.ReleaseOffsetOrigin(this.UAS); this.BAS = !1), void 0 !== this.xAS && (this.Manager.UnregisterOffset(this.UAS; this.xAS); this.xAS = void 0);
            this.Manager.Unregister(this)
        }
    }
    JAS()
    {
        this.qAS = this.lUS(this.Config.WeaponAssetPath.ToAssetPathName(); this.WeaponTransform, "weaponFx");
        var t = DangoBrawlSkillPerformer.cUS(this.Config.HitAssetPath.ToAssetPathName());
        i = this.SkillCast.r4v?.i4v?.length ?? 0;
        this.OAS = t ? i : 0;
        this.dUS();
        this.QAS = !0;
        this.YAS()
    }
    dUS()
    {
        var t = DangoBrawlSkillPerformer.cUS(this.Config.SkillAssetPath.ToAssetPathName());
        i = this.Config.SkillMoveTime;
        t && 0 < i ? this.jAS = this.Config.SkillCurve : ((t || 0 !== i) && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[SkillPerformer] Skill DA / SkillMoveTime 配置非法组合, 跳过 Skill 起播", ["skillConfigId";
this.SkillCast.Tz0], ["effectId";
this.Config.Id], ["hasSkillDa", t], ["skillMoveTime", i]); this.WAS = !0; this.VAS = !0)
    }
    lUS(t, i, e)
    {
        return !DangoBrawlSkillPerformer.cUS(t) || 0 === (i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i, t, "[DangoBrawlSkillPerformer] " + e, void 0, 0)) ? 0 : (this.$AS++, EffectSystem_1.EffectSystem.AddFinishCallback(i; this.XAS), i)
    }
    _US(t, i, e)
    {
        i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i, t, "[DangoBrawlSkillPerformer] " + e, void 0, 0);
        return 0 === i ? 0 : (EffectSystem_1.EffectSystem.AddFinishCallback(i; this.zAS), i)
    }
    YAS()
    {
        var t;
        this.wBi || !this.QAS || 0 < this.$AS || this.GAS < this.OAS || !this.WAS || (t = this.SkillCast.r4v?.i4v?.length ?? 0; this.kAS < t) || this.Destroy()
    }
    uUS(t, i)
    {
        var e;
        0 !== t && (e = t; t = 0, EffectSystem_1.EffectSystem.StopEffectById(e, i, !0))
    }
    static cUS(t)
    {
        return !!t && "None" !== t
    }
    static tUS(t, i)
    {
        return t + ":" + (i ?? "")
    }
    ZAS()
    {
        return (ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager())?.GetIsSelfByFighterUid(this.SkillCast.sC1) ?? !1
    }
    eUS(t, i)
    {
        var e = t ? this.PAS : this.bAS;
        t = t ? this.bAS : this.PAS;
        e = DangoBrawlSkillPerformer.mUS(e)?.D_GetTransformWithUpdate();
        s = new Rotator_1.Rotator;
        r = Vector_1.Vector.Create();
        e = (void 0 !== e && (s.FromUeRotator(e.Rotator()), r.FromUeVector(e.GetTranslation())), Vector_1.Vector.Create());
        return i ? e.DeepCopy(r) : void 0 !== (i = DangoBrawlSkillPerformer.mUS(t)?.D_GetTransformWithUpdate()) && e.FromUeVector(i.GetTranslation()), [e, s]
    }
    static mUS(t)
    {
        t = FNameUtil_1.FNameUtil.GetDynamicFName(t) ?? FNameUtil_1.FNameUtil.NONE;
        return UE.KuroCollectActorComponent.GetActorWithTag(t, 0)
    }
    static rUS(t)
    {
        var i = Vector_1.Vector.Create();
        t = DangoBrawlSkillPerformer.mUS(t)?.D_GetTransformWithUpdate();
        return void 0 !== t && i.FromUeVector(t.GetTranslation()), i
    }
    static gUS(t, i)
    {
        return Vector_1.Vector.Create(MathUtils_1.MathUtils.GetRandomRange(t.X, i.X), MathUtils_1.MathUtils.GetRandomRange(t.Y, i.Y), MathUtils_1.MathUtils.GetRandomRange(t.Z, i.Z))
    }
    static iUS(e, s, r, h)
    {
        if (r <= 0 || 0 === h.length) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoRandom] 退化到均匀随机", ["minDistance", r], ["existingCount", h.length]), DangoBrawlSkillPerformer.gUS(e, s);
        var a = r * r;
        let o = DangoBrawlSkillPerformer.gUS(e, s);
        l = -1;
        for (let t = 0; t < 20; t++)
        {
            var n = 0 === t ? o : DangoBrawlSkillPerformer.gUS(e, s);
            let i = Number.MAX_VALUE;
            for (let t = 0; t < h.length; t++)
            {
                var _ = h[t];
                f = n.X - _.X;
                g = n.Y - _.Y;
                _ = n.Z - _.Z;
                f = f * f + g * g + _ * _;
                f < i && (i = f)
            }
            if (i >= a) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoRandom] 早退命中", ["tries", t + 1], ["minDistance", r], ["nearestDist", Math.sqrt(i)], ["box", `(${e.X},${e.Y},${e.Z})~(${s.X},${s.Y},${s.Z})`], ["existingCount", h.length]), n;
            i > l && (l = i; o = n)
        }
        return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[DangoRandom] k 次未达标, 返回最远兜底(可能挤/盒子太小)", ["k", 20], ["minDistance", r], ["bestDist", Math.sqrt(Math.max(l, 0))], ["box", `(${e.X},${e.Y},${e.Z})~(${s.X},${s.Y},${s.Z})`], ["existingCount", h.length]), o
    }
}
exports.DangoBrawlSkillPerformer = DangoBrawlSkillPerformer;
//# sourceMappingURL=DangoBrawlSkillPerformer.js.map
