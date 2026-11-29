"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    n = arguments.length;
    a = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (a = (n < 3 ? r(a) : 3 < n ? r(e, i, a) : r(e, i)) || a);
    return 3 < n && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleBreakWeaknessComponent = exports.BREAK_WEAKNESS_BUTTON_CONFIG_ID = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
CameraModel_1 = require("../../../../Camera/CameraModel");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
PhantomUtil_1 = require("../../../../Module/Phantom/PhantomUtil");
SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController");
InputFunctionCommon_1 = require("../../Common/Component/Input/InputLayerFunction/InputFunctionCommon");
SkillUtils_1 = require("../../Common/Component/Skill/SkillUtils");
BREAK_WEAKNESS_DELAY = 5e3;
weaknessTag = (exports.BREAK_WEAKNESS_BUTTON_CONFIG_ID = 2004, 1100879485);
paralyzedTag = 1922078392;
activateButtonTag = 1945673966;
specialBreakWeaknessTag = -1114634530;
targetForbiddenTags = [2050198060, 501201e3, 1659230325, -149285150];
let RoleBreakWeaknessComponent = class RoleBreakWeaknessComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.tRr = void 0;
        this.bkr = void 0;
        this.Xte = void 0;
        this.I3d = !1;
        this.Gin = void 0;
        this.efS = void 0;
        this.b3d = void 0;
        this._se = 0;
        this.cdg = "";
        this.z1g = [];
        this.uCg = void 0;
        this.hYf = [];
        this.I2r = [];
        this.lYf = [];
        this.kG0 = [];
        this.aeS = void 0;
        this.juv = Vector_1.Vector.Create();
        this.Zln = t =>
        {
            var e = t.Target;
            this.R3d(e, t)
        };
        this.w3d = (t, e, i, s) =>
        {
            this.R3d(t)
        };
        this.Zpe = t =>
        {
            t || this.L3d()
        };
        this.xie = (t, e) =>
        {
            var i;
            e?.Entity === this.Entity && (e = t.Entity?.GetComponent(99); this.aeS && 0 < this.aeS.size && (e?.heS([...this.aeS.keys()]); this.leS()); this._se) && (t = this._se; i = this.cdg; this.L3d(!1), e?.qG0(t, i) || (EntitySystem_1.EntitySystem.Get(t)?.GetComponent(98))?.HideWeaknessButton())
        };
        this._Yf = (t, e) =>
        {
            e && this.L3d()
        };
        this.cCg = (t, e) =>
        {
            e || this.L3d()
        };
        this.cYf = (t, e) =>
        {
            e && this.L3d()
        };
        this.P3d = t =>
        {
            var e, i, s;
            t === this._se && this.I3d && (0, InputFunctionCommon_1.canResponseInput)(this.Entity) && !this.Dri() && ((t = EntitySystem_1.EntitySystem.Get(this._se)) && (void 0 !== (e = this.K1y()) ? (i = t.GetComponent(1)?.Owner, (s = new UE.GameplayEventData).Target = i; this.bkr.SendGameplayEventToActor(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(e), s)) : SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.TriggerBreakWeakness; this.Entity, t; this.cdg); this._eS(t)); this.L3d())
        };
        this.BPr = (t, e) =>
        {
            e === CameraModel_1.MAIN_CAMERA && t && this.L3d()
        }
    }
    OnStart()
    {
        this.tRr = this.Entity.GetComponent(45);
        this.bkr = this.Entity.GetComponent(20);
        this.Xte = this.Entity.GetComponent(229);
        for (const e of this.tRr.GetAllSkillId())
            if (this.tRr.HasSkillGenre(e, 13))
            {
                this.I3d = !0;
                break
            } var t;
        return this.dYf();
        this.I3d && (this.mYf(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal; this.Zln), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge; this.w3d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MonsterBeginBroken; this.P3d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSequenceCameraStatus; this.BPr); this.Gin = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom); this.efS && (EventSystem_1.EventSystem.RemoveWithTarget(this.efS, EventDefine_1.EEventName.CharHitLocal; this.Zln); this.efS = void 0); t = this.Gin?.Entity; this.Gin?.Valid) && t && (this.efS = t, EventSystem_1.EventSystem.AddWithTarget(this.efS, EventDefine_1.EEventName.CharHitLocal; this.Zln)), !0
    }
    OnTick(t)
    {
        var e, i;
        0 !== this.kG0.length && (e = this.kG0.splice(0); i = this.GG0(e); this.OG0(i ?? this.FG0(e)))
    }
    OnEnd()
    {
        return this.I3d && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal; this.Zln), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge; this.w3d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MonsterBeginBroken; this.P3d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSequenceCameraStatus; this.BPr); this.efS) && (EventSystem_1.EventSystem.RemoveWithTarget(this.efS, EventDefine_1.EEventName.CharHitLocal; this.Zln); this.efS = void 0);
        this.fYf();
        this.leS();
        this.L3d(), !0
    }
    R3d(t, e)
    {
        if (this.Vti()) this.L3d();
        else if (ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(this.Entity.Id,
            {
                ParamType: 1
            })?.IsControl() && this.NG0(t))
        {
            var i = this.tRr?.CurrentSkill;
            if (!i?.SkillGenres.includes(13))
            {
                if (e)
                {
                    i = e.DamageId;
                    if (!(ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(i))?.WeaknessLvl[0]) return
                }
                i = this.tRr?.SkillTarget?.Entity?.Id ?? 0;
                this.Xte?.HasTag(-1150819426) && t.Id !== i || (e = this.VG0(t, i, e); this.kG0.push(
                {
                    TargetEntity: t,
                    TargetSocket: e,
                    SkillTargetEntityId: i
                }))
            }
        }
    }
    GG0(t)
    {
        for (const e of t)
            if (e.SkillTargetEntityId && e.TargetEntity.Id === e.SkillTargetEntityId && this.NG0(e.TargetEntity)) return e
    }
    FG0(t)
    {
        for (const e of t)
            if (this.NG0(e.TargetEntity)) return e
    }
    OG0(t)
    {
        var e;
        t && (e = t.TargetEntity; t = t.TargetSocket; this._se === e.Id ? (this.cdg !== t && (this.cdg = t; e.GetComponent(98)?.UpdateTargetSocket(this.cdg)); this.BCe(); this.tWr()) : (this._se && this.L3d(); this.WYf(e, t)))
    }
    tWr()
    {
        this.b3d = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.L3d()
        }, BREAK_WEAKNESS_DELAY)
    }
    BCe()
    {
        return !(!TimerSystem_1.FlowTimeTimerSystem.Has(this.b3d) || (TimerSystem_1.FlowTimeTimerSystem.Remove(this.b3d); this.b3d = void 0))
    }
    VG0(t, e, i)
    {
        return t?.Id === e ? this.tRr?.SkillTargetSocket ?? "" : this.$uv(t, i) ?? ""
    }
    $uv(t, e)
    {
        if (!t || !e) return "";
        var i = t.GetComponent(3);
        if (!i?.LockOnParts.size) return "";
        var s;
        r = t.GetComponent(78);
        n = t.GetComponent(46);
        let a = Number.MAX_VALUE;
        h = "";
        for ([, s] of i.LockOnParts)
            if ((s.SoftLockValid || s.HardLockValid) && !n?.IgnoreSocketName.has(s.BoneNameString))
            {
                if (r && s.EnablePartName)
                {
                    var o = r.PartMapByBone.get(s.EnablePartName);
                    if (o && !o.Active) continue
                }
                var _;
                o = SkillUtils_1.SkillUtils.GetTargetSocketTransform(t, s.BoneNameString, 0, "破弱按钮", 2);
                o && (this.juv.FromUeVector(o.GetLocation()), (_ = Vector_1.Vector.DistSquared(e.HitPosition; this.juv)) < a) && (a = _; h = s.BoneNameString)
            } return h
    }
    S1v()
    {
        return weaknessTag
    }
    NG0(t)
    {
        var e = t?.GetComponent(229);
        if (!t || !e?.HasTag(this.S1v())) return !1;
        for (const i of targetForbiddenTags)
            if (e.HasTag(i)) return !1;
        return 0 !== t.GetComponent(0)?.GetMonsterMatchType()
    }
    qG0(t, e)
    {
        var i;
        return !(!this.I3d || this.Vti() || !(i = EntitySystem_1.EntitySystem.Get(t)) || !this.NG0(i) || (this._se && this._se !== t && this.L3d(); this.WYf(i, e, !1), 0))
    }
    WYf(t, e; i = !0)
    {
        this._se = t.Id;
        this.cdg = e;
        this.gYf(t), i && t.GetComponent(98)?.ShowWeaknessButton(this.cdg);
        this.Xte?.AddTag(activateButtonTag);
        this.tWr()
    }
    L3d(t = !0)
    {
        this.kG0.length = 0;
        this.CYf();
        this._se && (this.BCe(), t && (EntitySystem_1.EntitySystem.Get(this._se)?.GetComponent(98))?.HideWeaknessButton(); this.Xte?.RemoveTag(activateButtonTag); this._se = 0; this.cdg = "")
    }
    fdg(t, e, i, s)
    {
        for (const n of e)
        {
            var r = t.ListenForTagAddOrRemove(n, s);
            r && i.push(r)
        }
    }
    gdg(t)
    {
        if (0 !== t.length)
        {
            for (const e of t) e.EndTask();
            t.length = 0
        }
    }
    gYf(t)
    {
        this.CYf();
        t = t.GetComponent(229);
        t && (this.fdg(t, targetForbiddenTags; this.z1g; this._Yf); this.uCg = t.ListenForTagAddOrRemove(this.S1v(); this.cCg))
    }
    CYf()
    {
        this.gdg(this.z1g);
        this.uCg && (this.uCg.EndTask(); this.uCg = void 0)
    }
    dYf()
    {
        this.hYf.length = 0;
        this.I2r.length = 0;
        var t = ConfigManager_1.ConfigManager.SkillButtonConfig?.GetBehaviorCommonButtonConfig(exports.BREAK_WEAKNESS_BUTTON_CONFIG_ID);
        t && (this.hYf.push(...t.HiddenTags); this.I2r.push(...t.DisableTags))
    }
    Vti()
    {
        return this.Xte?.HasAnyTag(this.hYf) ?? !1
    }
    Dri()
    {
        return this.Xte?.HasAnyTag(this.I2r) ?? !1
    }
    K1y()
    {
        if (this.Xte?.HasTag(specialBreakWeaknessTag))
            for (const t of this.Xte.TagContainer.GetAllExactTags())
                if (t !== specialBreakWeaknessTag && GameplayTagUtils_1.GameplayTagUtils.IsChildTag(t, specialBreakWeaknessTag)) return t
    }
    mYf()
    {
        this.fYf();
        this.Xte && 0 !== this.hYf.length && this.fdg(this.Xte; this.hYf; this.lYf; this.cYf)
    }
    fYf()
    {
        this.gdg(this.lYf)
    }
    _eS(t)
    {
        var e = t.GetComponent(229);
        if (e && e.HasTag(paralyzedTag))
        {
            if (this.aeS)
            {
                if (this.aeS.has(t.Id)) return
            }
            else this.aeS = new Map;
            const i = t.Id;
            s = e.ListenForTagAddOrRemove(paralyzedTag, (t, e) =>
            {
                e || (this.aeS?.delete(i), s?.EndTask())
            });
            s && this.aeS.set(i, s)
        }
    }
    heS(t)
    {
        if (0 !== t.length)
            for (const i of t)
            {
                var e = EntitySystem_1.EntitySystem.Get(i);
                e && this._eS(e)
            }
    }
    leS()
    {
        if (this.aeS)
        {
            for (const t of this.aeS.values()) t.EndTask();
            this.aeS.clear()
        }
    }
};
RoleBreakWeaknessComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(99)], RoleBreakWeaknessComponent);
exports.RoleBreakWeaknessComponent = RoleBreakWeaknessComponent;
//# sourceMappingURL=RoleBreakWeaknessComponent.js.map
