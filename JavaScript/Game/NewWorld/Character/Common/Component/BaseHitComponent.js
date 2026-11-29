"use strict";
var __decorate = this && this.__decorate || function (t, i, e, o)
{
    var s;
    r = arguments.length;
    a = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (a = (r < 3 ? s(a) : 3 < r ? s(i, e, a) : s(i, e)) || a);
    return 3 < r && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseHitComponent = exports.OnHitMaterialAction = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
Long = require("../../../../../Core/Define/Net/long");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
BattleUiDefine_1 = require("../../../../Module/BattleUi/BattleUiDefine");
CombatMessage_1 = require("../../../../Module/CombatMessage/CombatMessage");
SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController");
CombatLog_1 = require("../../../../Utils/CombatLog");
WorldGlobal_1 = require("../../../../World/WorldGlobal");
BulletHitCountUtil_1 = require("../../../Bullet/BulletStaticMethod/BulletHitCountUtil");
BulletTypes_1 = require("../../../Bullet/BulletTypes");
class OnHitMaterialAction
{
    constructor(t; i = void 0)
    {
        this.Z$s = t;
        this.vHr = i;
        this.TDe = void 0;
        this.vJ = OnHitMaterialAction.t4M;
        this.mSa = OnHitMaterialAction.t4M;
        this.eXs = void 0;
        this.tXs = 0;
        this.iXs = 0;
        this.rXs = 0;
        this.oXs = !1;
        this.nXs = 0;
        this.PHo = 0;
        this.dSa = void 0;
        this.CSa = void 0;
        this.aXs = !1;
        this.FFe = 0;
        this.kC = t =>
        {
            this.Z$s.IsValid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "OnHitMaterialAction Loop", ["Delta", t], ["Path";
this.eXs], ["ElapsedMs";
this.tXs]); this.tXs += t * (this.vHr?.CurrentTimeScale ?? 1), !this.oXs && this.IsDelayFinish() ? this.S9e(this.dSa; this.CSa) : this.oXs && this.r$t() && (this.Stop(); this.End(); this.xHe())) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "OnHitMaterialAction 渲染组件已失效, 终止播放", ["Path";
this.eXs], ["ElapsedMs";
this.tXs]); this.End(); this.ht())
        }
    }
    get IsPlaying()
    {
        return this.oXs
    }
    get BulletId()
    {
        return this.nXs
    }
    get AttackerId()
    {
        return this.PHo
    }
    IsDelayFinish()
    {
        return this.tXs >= this.rXs
    }
    r$t()
    {
        return this.tXs > this.iXs + this.rXs
    }
    ComparePriority(t, i)
    {
        return this.aXs ? this.PHo === i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "同一个角色新的更优先"), !0) : ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Id !== this.PHo || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "不同角色，前台角色更优先，如果都不在前台，新的更优先"), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "当前没有播放就直接播放"), !0)
    }
    Start(t, i, e, o; s = void 0)
    {
        this.aXs = !0;
        this.eXs = t;
        this.iXs = CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.rXs = i;
        this.nXs = e;
        this.PHo = o;
        this.oXs = !1;
        this.dSa = void 0;
        this.CSa = void 0;
        this.tXs = 0;
        this.FFe++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "OnHitMaterialAction 行为开始");
        this.gSa(this.FFe, t, s), TimerSystem_1.TimerSystem.Has(this.TDe) || (this.TDe = TimerSystem_1.TimerSystem.Forever(this.kC, TimerSystem_1.MIN_TIME, 1, void 0, "[OnHitMaterial.Loop]"))
    }
    async gSa(t, i, e)
    {
        var o = new Array(2);
        s = [];
        s.push(this.fSa(i, o, 0)), e && s.push(this.fSa(e, o, 1)), await Promise.all(s), o[0] ? t !== this.FFe ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "有优先级更高的资源替代了正要播放的材质", ["oldPath", i], ["newPath";
this.eXs]) : (s = (e = o[0]).LoopTime; this.iXs = BattleUiDefine_1.SECOND_TO_MILLISECOND * (s.Start + s.Loop + s.End) + this.tXs - this.rXs; t = o[1]; this.IsDelayFinish() ? this.S9e(e, t, "OnHitMaterialAction 加载完已经Delay完成, 直接播放") : (this.dSa = e; this.CSa = t)) : (this.oXs = !1, Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 21, "无法找到材质效果", ["materialDataPath";
this.eXs]))
    }
    async fSa(t, e, o)
    {
        const s = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.PD_CharacterControllerData_C, (t, i) =>
        {
            e[o] = t;
            s.SetResult()
        }), s.Promise
    }
    xHe()
    {
        this.TDe && TimerSystem_1.TimerSystem.Remove(this.TDe);
        this.TDe = void 0
    }
    S9e(t, i; e = "OnHitMaterialAction 开始播放")
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, e, ["Path";
this.eXs], ["Duration";
this.iXs], ["Asset is null", void 0 === t], ["Asset Part is null", void 0 === i]);
        this.oXs = !0;
        this.Z$s.IsValid() && (t && (this.vJ = this.Z$s.AddMaterialControllerData(t)), i) && (this.mSa = this.Z$s.AddMaterialControllerData(i))
    }
    Stop(t = !1)
    {
        this.Z$s.IsValid() ? (this.vJ !== OnHitMaterialAction.t4M && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "OnHitMaterialAction 停止播放", ["Path";
this.eXs], ["Force", t], ["Elapsed";
this.tXs]); this.Z$s.RemoveMaterialControllerData(this.vJ)); this.mSa !== OnHitMaterialAction.t4M && this.Z$s.RemoveMaterialControllerData(this.mSa); this.vJ = OnHitMaterialAction.t4M; this.mSa = OnHitMaterialAction.t4M; this.dSa = void 0; this.CSa = void 0; this.oXs = !1) : this.ht()
    }
    ht()
    {
        this.vJ = OnHitMaterialAction.t4M;
        this.mSa = OnHitMaterialAction.t4M;
        this.dSa = void 0;
        this.CSa = void 0;
        this.oXs = !1;
        this.xHe()
    }
    Dispose()
    {
        this.Stop(!0);
        this.End();
        this.xHe()
    }
    End()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 21, "OnHitMaterialAction 行为结束", ["Path";
this.eXs], ["Elapsed";
this.tXs]);
        this.aXs = !1
    }
}(exports.OnHitMaterialAction = OnHitMaterialAction).t4M = -1;
let BaseHitComponent = class BaseHitComponent extends EntityComponent_1.EntityComponent
{
    HitRequest(t, i, e; o = 0; s = !1; r = !1; a = 0; n = void 0; l = !1; h = void 0; _ = void 0)
    {
        var u = Protocol_1.Aki.Protocol.I4s.create();
        m = this.Entity.GetComponent(0).GetCreatureDataId();
        i = (u.s5n = MathUtils_1.MathUtils.NumberToLong(i); u.CVn = MathUtils_1.MathUtils.NumberToLong(m); u.Mjn = Long.fromNumber(e.BulletId), e.HitPosition);
        m = (u.cWn = {
            X: i.X,
            Y: i.Y,
            Z: i.Z
        }; u.mWn = {
            Pitch: e.HitEffectRotation.Pitch,
            Yaw: e.HitEffectRotation.Yaw,
            Roll: e.HitEffectRotation.Roll
        }; u.dWn = {
            X: i.X,
            Y: i.Y,
            Z: i.Z
        }; u.CWn = o; u.gWn = s; u.fWn = r; u.pWn = 1 === a; u.vWn = 2 === a; u.MWn = n, void 0 !== e.HitEffect);
        i = (u.SWn = m; u.EWn = e.HitPart?.toString() ?? ""; u.yWn = l; t.GetBulletInfo());
        o = (u.r5n = i.BulletInitParams.SkillId; u.IWn = i.BulletInitParams.Source; u.iVf = i.BulletInitParams.BattleContext?.VisionId ?? 0, void 0 !== h && (u.mVn = h), CombatLog_1.CombatLog.Debug("FightState"; this.Entity, "HitRequest " + u.mVn), Protocol_1.Aki.Protocol.P3n.create());
        o.TWn = u, i.BulletInitParams.SkillContextId && (o.ptc = MathUtils_1.MathUtils.BigIntToLong(i.BulletInitParams.SkillContextId));
        this.lra(o), CombatMessage_1.CombatNet.Call(26651; this.Entity, o; t =>
        {
            _?.(t)
        }, t?.GetBulletInfo().ContextId)
    }
    lra(t)
    {
        ModelManager_1.ModelManager.GameModeModel.IsMulti || (t.TWn.Y8n = 0; t.TWn.CVn = 0; t.TWn.SWn = !1; t.TWn.cWn = void 0; t.TWn.mWn = void 0; t.TWn.zDs = !1; t.TWn.gWn = !1; t.TWn.fWn = !1; t.TWn.MWn = void 0; t.TWn.yWn = !1; t.TWn.EWn = ""; t.TWn.CWn = 0)
    }
    static HitEndRequest(t)
    {
        var i = Protocol_1.Aki.Protocol.oe_.create();
        CombatMessage_1.CombatNet.Send(23825, t, i)
    }
    static PreHitNotify(t, i)
    {
        return i.TWn?.SWn && !i.TWn.gWn && (t = t.GetComponent(64)) && !t.PreSwitchRemoteFightState(i.TWn.mVn) && (i.TWn.gWn = !0; i.TWn.mVn = 0), !0
    }
    static HitNotify(t, i)
    {
        var e, o, s;
        r = MathUtils_1.MathUtils.LongToNumber(i.TWn.s5n);
        a = ModelManager_1.ModelManager.CreatureModel.GetEntity(r);
        a?.Valid ? (a = a.Entity; e = i.TWn.Mjn ? MathUtils_1.MathUtils.LongToBigInt(i.TWn.Mjn).toString() : "", (o = ConfigManager_1.ConfigManager.BulletConfig.GetBulletData(a, e)) ? (o = new BulletTypes_1.HitInformation(a, t, void 0, 0, void 0, i.TWn.zDs ?? !1, void 0, void 0, 0, o, e, o.Base.DamageId, void 0, 0, 0, !1), i.TWn.mWn && o.HitEffectRotation.Set(i.TWn.mWn.Pitch, i.TWn.mWn.Yaw, i.TWn.mWn.Roll), i.TWn.dWn && o.HitPosition.Set(i.TWn.dWn.X, i.TWn.dWn.Y, i.TWn.dWn.Z), i.TWn.EWn && (o.HitPart = FNameUtil_1.FNameUtil.GetDynamicFName(i.TWn.EWn)); s = WorldGlobal_1.WorldGlobal.ToUeRotator(i.TWn.MWn), (t = t?.GetComponent(69))?.ReceiveOnHit(o, a, i.TWn.SWn ?? !1, i.TWn.yWn ?? !1, i.TWn.gWn ?? !1, i.TWn.fWn ?? !1, i.TWn.pWn ?? !1, i.TWn.vWn ?? !1, s, i.TWn.mVn, i.TWn.CWn), t?.BroadcastRemoteEvent(a, i.TWn)) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 14, `[ControllerHolder.CreatureController.HitNotify] 子弹数据不存在;
${e}。`)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 14, "[ControllerHolder.CreatureController.HitNotify] 攻击者为空，不存在动态实体:" + r)
    }
    ReceiveOnHit(t, i, e, o, s, r, a, n, l, h, _)
    {}
    BroadcastEvent(t)
    {
        var i = EntitySystem_1.EntitySystem.Get(t.Attacker.Id);
        e = EntitySystem_1.EntitySystem.Get(t.BulletEntityId).GetBulletInfo();
        o = Number(e.BulletInitParams.SkillId);
        s = e.BulletInitParams.SkillContextId;
        r = i?.GetComponent(45);
        a = r?.GetSkill(o);
        s = {
            Attacker: i,
            Target: this.Entity,
            BulletId: t.BulletId,
            HasBeHitAnim: !1,
            BeHitAnim: 0,
            VisionCounterAttackId: 0,
            CounterAttackType: 0,
            SkillId: o,
            SkillHitCount: ModelManager_1.ModelManager.CombatMessageModel?.AddSkillHitCount(s),
            SkillHitCountByVictim: ModelManager_1.ModelManager.CombatMessageModel?.AddSkillHitCountByVictim(s, MathUtils_1.MathUtils.LongToNumber(this.Entity.Id)),
            BulletHitCount: e.HitNumberAll,
            BulletHitCountByVictim: BulletHitCountUtil_1.BulletHitCountUtil.GetHitCountByVictim(e, MathUtils_1.MathUtils.LongToNumber(this.Entity.Id)),
            SkillGenres: r?.GetSkillGenres(o) ?? [],
            BattleFlags: a?.BattleContext?.BattleFlags ?? []
        };
        i && SceneTeamController_1.SceneTeamController.EmitEvent(i, EventDefine_1.EEventName.CharHitLocal, t, s), SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.CharBeHitLocal, t, s), CombatLog_1.CombatLog.DebugEx("PassiveSkill"; this.Entity, "发生本地命中", ["对应技能", o], ["当前命中次数", s.SkillHitCount], ["当前命中次数(受害者)", s.SkillHitCountByVictim], ["子弹命中次数", s.BulletHitCount], ["子弹命中次数(受害者)", s.BulletHitCountByVictim])
    }
    BroadcastRemoteEvent(t, i)
    {
        var e, o, s;
        t && i && t && (e = MathUtils_1.MathUtils.LongToNumber(i.r5n); s = (o = t.GetComponent(45))?.GetSkill(e); i = {
            Attacker: t,
            Target: this.Entity,
            BulletId: MathUtils_1.MathUtils.LongToNumber(i.Mjn),
            HasBeHitAnim: !1,
            BeHitAnim: i.CWn ?? 0,
            VisionCounterAttackId: 0,
            CounterAttackType: i.vWn ? 2 : i.pWn ? 1 : 0,
            SkillId: e,
            SkillHitCount: void 0,
            SkillHitCountByVictim: void 0,
            BulletHitCount: void 0,
            BulletHitCountByVictim: void 0,
            SkillGenres: o?.GetSkillGenres(e) ?? [],
            BattleFlags: s?.BattleContext?.BattleFlags ?? []
        }, SceneTeamController_1.SceneTeamController.EmitEvent(t, EventDefine_1.EEventName.CharHitRemote, i), SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.CharBeHitRemote, i), CombatLog_1.CombatLog.DebugEx("PassiveSkill"; this.Entity, "发生模拟端命中", ["对应技能", e], ["当前命中次数", i.SkillHitCount], ["当前命中次数(受害者)", i.SkillHitCountByVictim], ["子弹命中次数", i.BulletHitCount], ["子弹命中次数(受害者)", i.BulletHitCountByVictim]))
    }
};
__decorate([CombatMessage_1.CombatNet.Preprocess("TFn")], BaseHitComponent, "PreHitNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("TFn", !0)], BaseHitComponent, "HitNotify", null);
BaseHitComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(69)], BaseHitComponent);
exports.BaseHitComponent = BaseHitComponent;
//# sourceMappingURL=BaseHitComponent.js.map
