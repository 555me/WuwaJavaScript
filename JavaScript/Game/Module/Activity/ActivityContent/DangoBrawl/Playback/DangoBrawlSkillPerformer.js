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
        this.tHS = "Born_PlayerEffect";
        this.iHS = "Born_NPCEffect";
        this.rHS = "Born_Player";
        this.oHS = "Born_NPC";
        this.Manager = void 0;
        this.Config = void 0;
        this.SkillCast = void 0;
        this.WeaponTransform = new UE.TransformDouble;
        this.FlightStartTransform = new UE.TransformDouble;
        this.FlightEndTransform = new UE.TransformDouble;
        this.nHS = "";
        this.sHS = !1;
        this.aHS = void 0;
        this.tXs = 0;
        this.hHS = 0;
        this.lHS = 0;
        this._HS = 0;
        this.uHS = 0;
        this.cHS = [];
        this.dHS = 0;
        this.mHS = !1;
        this.gHS = 0;
        this.fHS = void 0;
        this.pHS = 0;
        this.vHS = !1;
        this.yHS = !1;
        this.SHS = !1;
        this.wBi = !1;
        this.MHS = i =>
        {
            if (!this.wBi)
            {
                if (this.pHS--; i === this.uHS) this.uHS = 0;
                else
                    for (let t = 0; t < this.cHS.length; t++)
                        if (this.cHS[t] === i)
                        {
                            this.cHS[t] = 0;
                            break
                        } this.EHS()
            }
        };
        this.IHS = t =>
        {
            this.wBi || (this.vHS = !0; t === this.dHS && (this.dHS = 0); this.EHS())
        };
        this.Manager = t;
        this.Config = i;
        this.SkillCast = e
    }
    Start()
    {
        this.pMn();
        this.THS()
    }
    pMn()
    {
        var t = this.RHS(),
            [i, e] = this.wHS(t; this.Config.WeaponTargetSelf);
        this.nHS = DangoBrawlSkillPerformer.LHS(t; this.Config.OffsetGroupName);
        this.sHS = this.Manager.TryClaimOffsetOrigin(this.nHS);
        let s;
        s = this.sHS ? Vector_1.Vector.Create() : DangoBrawlSkillPerformer.PHS(this.Config.OffsetMin; this.Config.OffsetMax; this.Config.RandomDistance; this.Manager.GetActiveOffsets(this.nHS));
        this.Manager.RegisterOffset(this.nHS, s);
        this.aHS = s, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoRandom] offset 决定", ["groupKey";
this.nHS], ["holdsOrigin";
this.sHS], ["randomDistance";
this.Config.RandomDistance], ["offset", `(${s.X},${s.Y},${s.Z})`]);
        var r = Vector_1.Vector.Create();
        e = (r.FromUeVector(this.Config.WeaponOffset), t || (r.X = -r.X), r.AdditionEqual(s), new UE.TransformDouble(e.ToUeRotator(), i.ToUeVector(), Vector_1.Vector.OneVectorDouble));
        i = UE.KismetMathLibrary.D_TransformLocation(e, r.ToUeVector());
        e = Vector_1.Vector.Create();
        r = (e.FromUeVector(i), DangoBrawlSkillPerformer.bHS(t ? this.oHS : this.rHS));
        i = this.Config.TowardOpposite;
        t = DangoBrawlSkillPerformer.bHS(t ? this.rHS : this.oHS);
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
        this.wBi || (this.tXs += t; this.DHS(); this.AHS(); this.UHS(); this.BHS(); this.xHS(); this.EHS())
    }
    BHS()
    {
        if (0 !== this.dHS && !(this.Config.SkillMoveTime <= 0))
        {
            let t = (this.tXs - this.gHS) / (1e3 * this.Config.SkillMoveTime);
            t < 0 ? t = 0 : 1 < t && (t = 1);
            var i = void 0 !== this.fHS ? this.fHS.GetFloatValue(t) : t;
            i = UE.KismetMathLibrary.D_VLerp(this.FlightStartTransform.GetTranslation(); this.FlightEndTransform.GetTranslation(), i);
            e = EffectSystem_1.EffectSystem.GetEffectActor(this.dHS);
            e?.IsValid() && e.D_K2_SetActorLocation(i, !1, void 0, !0)
        }
    }
    DHS()
    {
        var t = this.SkillCast.r4v?.i4v;
        if (void 0 !== t && 0 !== t.length && !(this.hHS >= t.length))
        {
            var i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage;
            if (void 0 !== i)
                for (var e = this.SkillCast.r4v.sAs; s = this.tXs; this.hHS < t.length;)
                {
                    if (s < this.Manager.GetSegmentHitDelayMs(this.SkillCast.Tz0; this.hHS)) break;
                    var r = t[this.hHS];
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
                        SourceItemUid: this.SkillCast.GAy
                    }));
                    this.hHS++
                }
        }
    }
    AHS()
    {
        if (!(this.lHS >= this._HS))
            for (var t = this.tXs; this.lHS < this._HS;)
            {
                if (t < this.Manager.GetSegmentHitDelayMs(this.SkillCast.Tz0; this.lHS)) break;
                var i = this.kHS(this.Config.HitAssetPath.ToAssetPathName(); this.FlightEndTransform, "hitFx#" + this.lHS);
                0 !== i && this.cHS.push(i);
                this.lHS++
            }
    }
    UHS()
    {
        var t;
        this.mHS || (t = 0 < this.Config.PlayTimeDelay ? 1e3 * this.Config.PlayTimeDelay : 0; this.tXs < t) || (this.mHS = !0; this.dHS = this.GHS(this.Config.SkillAssetPath.ToAssetPathName(); this.FlightStartTransform, "skillFx"); 0 === this.dHS ? (this.vHS = !0; this.EHS()) : this.gHS = this.tXs)
    }
    xHS()
    {
        this.yHS || 0 === this.dHS || this.tXs - this.gHS < 1e3 * this.Config.SkillMoveTime || (this.yHS = !0, EffectSystem_1.EffectSystem.StopEffectById(this.dHS, "[DangoBrawlSkillPerformer] loop end", !0))
    }
    Destroy()
    {
        if (!this.wBi)
        {
            this.wBi = !0;
            this.OHS(this.uHS, "[DangoBrawlSkillPerformer.Destroy] weapon");
            this.OHS(this.dHS, "[DangoBrawlSkillPerformer.Destroy] skill");
            for (let t = 0; t < this.cHS.length; t++)
            {
                var i = this.cHS[t];
                0 !== i && EffectSystem_1.EffectSystem.StopEffectById(i, "[DangoBrawlSkillPerformer.Destroy] hit", !0)
            }
            this.cHS.splice(0);
            this.sHS && (this.Manager.ReleaseOffsetOrigin(this.nHS); this.sHS = !1), void 0 !== this.aHS && (this.Manager.UnregisterOffset(this.nHS; this.aHS); this.aHS = void 0);
            this.Manager.Unregister(this)
        }
    }
    THS()
    {
        this.uHS = this.kHS(this.Config.WeaponAssetPath.ToAssetPathName(); this.WeaponTransform, "weaponFx");
        var t = DangoBrawlSkillPerformer.qHS(this.Config.HitAssetPath.ToAssetPathName());
        i = this.SkillCast.r4v?.i4v?.length ?? 0;
        this._HS = t ? i : 0;
        this.FHS();
        this.SHS = !0;
        this.EHS()
    }
    FHS()
    {
        var t = DangoBrawlSkillPerformer.qHS(this.Config.SkillAssetPath.ToAssetPathName());
        i = this.Config.SkillMoveTime;
        t && 0 < i ? this.fHS = this.Config.SkillCurve : ((t || 0 !== i) && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[SkillPerformer] Skill DA / SkillMoveTime 配置非法组合, 跳过 Skill 起播", ["skillConfigId";
this.SkillCast.Tz0], ["effectId";
this.Config.Id], ["hasSkillDa", t], ["skillMoveTime", i]); this.vHS = !0; this.mHS = !0)
    }
    kHS(t, i, e)
    {
        return !DangoBrawlSkillPerformer.qHS(t) || 0 === (i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i, t, "[DangoBrawlSkillPerformer] " + e, void 0, 0)) ? 0 : (this.pHS++, EffectSystem_1.EffectSystem.AddFinishCallback(i; this.MHS), i)
    }
    GHS(t, i, e)
    {
        i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i, t, "[DangoBrawlSkillPerformer] " + e, void 0, 0);
        return 0 === i ? 0 : (EffectSystem_1.EffectSystem.AddFinishCallback(i; this.IHS), i)
    }
    EHS()
    {
        var t;
        this.wBi || !this.SHS || 0 < this.pHS || this.lHS < this._HS || !this.vHS || (t = this.SkillCast.r4v?.i4v?.length ?? 0; this.hHS < t) || this.Destroy()
    }
    OHS(t, i)
    {
        var e;
        0 !== t && (e = t; t = 0, EffectSystem_1.EffectSystem.StopEffectById(e, i, !0))
    }
    static qHS(t)
    {
        return !!t && "None" !== t
    }
    static LHS(t, i)
    {
        return t + ":" + (i ?? "")
    }
    RHS()
    {
        return (ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager())?.GetIsSelfByFighterUid(this.SkillCast.sC1) ?? !1
    }
    wHS(t, i)
    {
        var e = t ? this.tHS : this.iHS;
        t = t ? this.iHS : this.tHS;
        e = DangoBrawlSkillPerformer.NHS(e)?.D_GetTransformWithUpdate();
        s = new Rotator_1.Rotator;
        r = Vector_1.Vector.Create();
        e = (void 0 !== e && (s.FromUeRotator(e.Rotator()), r.FromUeVector(e.GetTranslation())), Vector_1.Vector.Create());
        return i ? e.DeepCopy(r) : void 0 !== (i = DangoBrawlSkillPerformer.NHS(t)?.D_GetTransformWithUpdate()) && e.FromUeVector(i.GetTranslation()), [e, s]
    }
    static NHS(t)
    {
        t = FNameUtil_1.FNameUtil.GetDynamicFName(t) ?? FNameUtil_1.FNameUtil.NONE;
        return UE.KuroCollectActorComponent.GetActorWithTag(t, 0)
    }
    static bHS(t)
    {
        var i = Vector_1.Vector.Create();
        t = DangoBrawlSkillPerformer.NHS(t)?.D_GetTransformWithUpdate();
        return void 0 !== t && i.FromUeVector(t.GetTranslation()), i
    }
    static VHS(t, i)
    {
        return Vector_1.Vector.Create(MathUtils_1.MathUtils.GetRandomRange(t.X, i.X), MathUtils_1.MathUtils.GetRandomRange(t.Y, i.Y), MathUtils_1.MathUtils.GetRandomRange(t.Z, i.Z))
    }
    static PHS(e, s, r, h)
    {
        if (r <= 0 || 0 === h.length) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoRandom] 退化到均匀随机", ["minDistance", r], ["existingCount", h.length]), DangoBrawlSkillPerformer.VHS(e, s);
        var a = r * r;
        let o = DangoBrawlSkillPerformer.VHS(e, s);
        l = -1;
        for (let t = 0; t < 20; t++)
        {
            var n = 0 === t ? o : DangoBrawlSkillPerformer.VHS(e, s);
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
