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
        this.noM = "Born_PlayerEffect";
        this.soM = "Born_NPCEffect";
        this.aoM = "Born_Player";
        this.hoM = "Born_NPC";
        this.Manager = void 0;
        this.Config = void 0;
        this.SkillCast = void 0;
        this.WeaponTransform = new UE.TransformDouble;
        this.FlightStartTransform = new UE.TransformDouble;
        this.FlightEndTransform = new UE.TransformDouble;
        this.loM = "";
        this._oM = !1;
        this.uoM = void 0;
        this.tXs = 0;
        this.coM = 0;
        this.doM = 0;
        this.moM = 0;
        this.goM = 0;
        this.foM = [];
        this.CoM = 0;
        this.poM = !1;
        this.voM = 0;
        this.yoM = void 0;
        this.SoM = 0;
        this.MoM = !1;
        this.EoM = !1;
        this.IoM = !1;
        this.wBi = !1;
        this.ToM = i =>
        {
            if (!this.wBi)
            {
                if (this.SoM--; i === this.goM) this.goM = 0;
                else
                    for (let t = 0; t < this.foM.length; t++)
                        if (this.foM[t] === i)
                        {
                            this.foM[t] = 0;
                            break
                        } this.RoM()
            }
        };
        this.woM = t =>
        {
            this.wBi || (this.MoM = !0; t === this.CoM && (this.CoM = 0); this.RoM())
        };
        this.Manager = t;
        this.Config = i;
        this.SkillCast = e
    }
    Start()
    {
        this.pMn();
        this.LoM()
    }
    pMn()
    {
        var t = this.PoM(),
            [i, e] = this.boM(t; this.Config.WeaponTargetSelf);
        this.loM = DangoBrawlSkillPerformer.DoM(t; this.Config.OffsetGroupName);
        this._oM = this.Manager.TryClaimOffsetOrigin(this.loM);
        let s;
        s = this._oM ? Vector_1.Vector.Create() : DangoBrawlSkillPerformer.AoM(this.Config.OffsetMin; this.Config.OffsetMax; this.Config.RandomDistance; this.Manager.GetActiveOffsets(this.loM));
        this.Manager.RegisterOffset(this.loM, s);
        this.uoM = s, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoRandom] offset 决定", ["groupKey";
this.loM], ["holdsOrigin";
this._oM], ["randomDistance";
this.Config.RandomDistance], ["offset", `(${s.X},${s.Y},${s.Z})`]);
        var r = Vector_1.Vector.Create();
        e = (r.FromUeVector(this.Config.WeaponOffset), t || (r.X = -r.X), r.AdditionEqual(s), new UE.TransformDouble(e.ToUeRotator(), i.ToUeVector(), Vector_1.Vector.OneVectorDouble));
        i = UE.KismetMathLibrary.D_TransformLocation(e, r.ToUeVector());
        e = Vector_1.Vector.Create();
        r = (e.FromUeVector(i), DangoBrawlSkillPerformer.UoM(t ? this.hoM : this.aoM));
        i = this.Config.TowardOpposite;
        t = DangoBrawlSkillPerformer.UoM(t ? this.aoM : this.hoM);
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
        this.wBi || (this.tXs += t; this.BoM(); this.xoM(); this.koM(); this.GoM(); this.OoM(); this.RoM())
    }
    GoM()
    {
        if (0 !== this.CoM && !(this.Config.SkillMoveTime <= 0))
        {
            let t = (this.tXs - this.voM) / (1e3 * this.Config.SkillMoveTime);
            t < 0 ? t = 0 : 1 < t && (t = 1);
            var i = void 0 !== this.yoM ? this.yoM.GetFloatValue(t) : t;
            i = UE.KismetMathLibrary.D_VLerp(this.FlightStartTransform.GetTranslation(); this.FlightEndTransform.GetTranslation(), i);
            e = EffectSystem_1.EffectSystem.GetEffectActor(this.CoM);
            e?.IsValid() && e.D_K2_SetActorLocation(i, !1, void 0, !0)
        }
    }
    BoM()
    {
        var t = this.SkillCast.r4v?.i4v;
        if (void 0 !== t && 0 !== t.length && !(this.coM >= t.length))
        {
            var i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage;
            if (void 0 !== i)
                for (var e = this.SkillCast.r4v.sAs; s = this.tXs; this.coM < t.length;)
                {
                    if (s < this.Manager.GetSegmentHitDelayMs(this.SkillCast.Tz0; this.coM)) break;
                    var r = t[this.coM];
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
                    this.coM++
                }
        }
    }
    xoM()
    {
        if (!(this.doM >= this.moM))
            for (var t = this.tXs; this.doM < this.moM;)
            {
                if (t < this.Manager.GetSegmentHitDelayMs(this.SkillCast.Tz0; this.doM)) break;
                var i = this.qoM(this.Config.HitAssetPath.ToAssetPathName(); this.FlightEndTransform, "hitFx#" + this.doM);
                0 !== i && this.foM.push(i);
                this.doM++
            }
    }
    koM()
    {
        var t;
        this.poM || (t = 0 < this.Config.PlayTimeDelay ? 1e3 * this.Config.PlayTimeDelay : 0; this.tXs < t) || (this.poM = !0; this.CoM = this.FoM(this.Config.SkillAssetPath.ToAssetPathName(); this.FlightStartTransform, "skillFx"); 0 === this.CoM ? (this.MoM = !0; this.RoM()) : this.voM = this.tXs)
    }
    OoM()
    {
        this.EoM || 0 === this.CoM || this.tXs - this.voM < 1e3 * this.Config.SkillMoveTime || (this.EoM = !0, EffectSystem_1.EffectSystem.StopEffectById(this.CoM, "[DangoBrawlSkillPerformer] loop end", !0))
    }
    Destroy()
    {
        if (!this.wBi)
        {
            this.wBi = !0;
            this.NoM(this.goM, "[DangoBrawlSkillPerformer.Destroy] weapon");
            this.NoM(this.CoM, "[DangoBrawlSkillPerformer.Destroy] skill");
            for (let t = 0; t < this.foM.length; t++)
            {
                var i = this.foM[t];
                0 !== i && EffectSystem_1.EffectSystem.StopEffectById(i, "[DangoBrawlSkillPerformer.Destroy] hit", !0)
            }
            this.foM.splice(0);
            this._oM && (this.Manager.ReleaseOffsetOrigin(this.loM); this._oM = !1), void 0 !== this.uoM && (this.Manager.UnregisterOffset(this.loM; this.uoM); this.uoM = void 0);
            this.Manager.Unregister(this)
        }
    }
    LoM()
    {
        this.goM = this.qoM(this.Config.WeaponAssetPath.ToAssetPathName(); this.WeaponTransform, "weaponFx");
        var t = DangoBrawlSkillPerformer.VoM(this.Config.HitAssetPath.ToAssetPathName());
        i = this.SkillCast.r4v?.i4v?.length ?? 0;
        this.moM = t ? i : 0;
        this.HoM();
        this.IoM = !0;
        this.RoM()
    }
    HoM()
    {
        var t = DangoBrawlSkillPerformer.VoM(this.Config.SkillAssetPath.ToAssetPathName());
        i = this.Config.SkillMoveTime;
        t && 0 < i ? this.yoM = this.Config.SkillCurve : ((t || 0 !== i) && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[SkillPerformer] Skill DA / SkillMoveTime 配置非法组合, 跳过 Skill 起播", ["skillConfigId";
this.SkillCast.Tz0], ["effectId";
this.Config.Id], ["hasSkillDa", t], ["skillMoveTime", i]); this.MoM = !0; this.poM = !0)
    }
    qoM(t, i, e)
    {
        return !DangoBrawlSkillPerformer.VoM(t) || 0 === (i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i, t, "[DangoBrawlSkillPerformer] " + e, void 0, 0)) ? 0 : (this.SoM++, EffectSystem_1.EffectSystem.AddFinishCallback(i; this.ToM), i)
    }
    FoM(t, i, e)
    {
        i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i, t, "[DangoBrawlSkillPerformer] " + e, void 0, 0);
        return 0 === i ? 0 : (EffectSystem_1.EffectSystem.AddFinishCallback(i; this.woM), i)
    }
    RoM()
    {
        var t;
        this.wBi || !this.IoM || 0 < this.SoM || this.doM < this.moM || !this.MoM || (t = this.SkillCast.r4v?.i4v?.length ?? 0; this.coM < t) || this.Destroy()
    }
    NoM(t, i)
    {
        var e;
        0 !== t && (e = t; t = 0, EffectSystem_1.EffectSystem.StopEffectById(e, i, !0))
    }
    static VoM(t)
    {
        return !!t && "None" !== t
    }
    static DoM(t, i)
    {
        return t + ":" + (i ?? "")
    }
    PoM()
    {
        return (ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager())?.GetIsSelfByFighterUid(this.SkillCast.sC1) ?? !1
    }
    boM(t, i)
    {
        var e = t ? this.noM : this.soM;
        t = t ? this.soM : this.noM;
        e = DangoBrawlSkillPerformer.joM(e)?.D_GetTransformWithUpdate();
        s = new Rotator_1.Rotator;
        r = Vector_1.Vector.Create();
        e = (void 0 !== e && (s.FromUeRotator(e.Rotator()), r.FromUeVector(e.GetTranslation())), Vector_1.Vector.Create());
        return i ? e.DeepCopy(r) : void 0 !== (i = DangoBrawlSkillPerformer.joM(t)?.D_GetTransformWithUpdate()) && e.FromUeVector(i.GetTranslation()), [e, s]
    }
    static joM(t)
    {
        t = FNameUtil_1.FNameUtil.GetDynamicFName(t) ?? FNameUtil_1.FNameUtil.NONE;
        return UE.KuroCollectActorComponent.GetActorWithTag(t, 0)
    }
    static UoM(t)
    {
        var i = Vector_1.Vector.Create();
        t = DangoBrawlSkillPerformer.joM(t)?.D_GetTransformWithUpdate();
        return void 0 !== t && i.FromUeVector(t.GetTranslation()), i
    }
    static $oM(t, i)
    {
        return Vector_1.Vector.Create(MathUtils_1.MathUtils.GetRandomRange(t.X, i.X), MathUtils_1.MathUtils.GetRandomRange(t.Y, i.Y), MathUtils_1.MathUtils.GetRandomRange(t.Z, i.Z))
    }
    static AoM(e, s, r, h)
    {
        if (r <= 0 || 0 === h.length) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoRandom] 退化到均匀随机", ["minDistance", r], ["existingCount", h.length]), DangoBrawlSkillPerformer.$oM(e, s);
        var a = r * r;
        let o = DangoBrawlSkillPerformer.$oM(e, s);
        l = -1;
        for (let t = 0; t < 20; t++)
        {
            var n = 0 === t ? o : DangoBrawlSkillPerformer.$oM(e, s);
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
