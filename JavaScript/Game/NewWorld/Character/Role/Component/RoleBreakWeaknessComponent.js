"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var n;
    r = arguments.length;
    a = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (a = (r < 3 ? n(a) : 3 < r ? n(e, i, a) : n(e, i)) || a);
    return 3 < r && a && Object.defineProperty(e, i, a), a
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
        this.c0y = void 0;
        this.b3d = void 0;
        this._se = 0;
        this.cdg = "";
        this.z1g = [];
        this.uCg = void 0;
        this.hYf = [];
        this.I2r = [];
        this.lYf = [];
        this.kG0 = [];
        this.Fhv = Vector_1.Vector.Create();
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
            e?.Entity === this.Entity && this._se && (e = this._se; i = this.cdg; this.L3d(!1), (t.Entity?.GetComponent(98))?.qG0(e, i) || (EntitySystem_1.EntitySystem.Get(e)?.GetComponent(97))?.HideWeaknessButton())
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
            t === this._se && this.I3d && (0, InputFunctionCommon_1.canResponseInput)(this.Entity) && !this.Dri() && ((t = EntitySystem_1.EntitySystem.Get(this._se)) && (void 0 !== (e = this.Djv()) ? (i = t.GetComponent(1)?.Owner, (s = new UE.GameplayEventData).Target = i; this.bkr.SendGameplayEventToActor(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(e), s)) : SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.TriggerBreakWeakness; this.Entity, t; this.cdg)); this.L3d())
        };
        this.BPr = (t, e) =>
        {
            e === CameraModel_1.MAIN_CAMERA && t && this.L3d()
        }
    }
    OnStart()
    {
        this.tRr = this.Entity.GetComponent(44);
        this.bkr = this.Entity.GetComponent(20);
        this.Xte = this.Entity.GetComponent(222);
        for (const e of this.tRr.GetAllSkillId())
            if (13 === this.tRr.GetSkillInfo(e)?.SkillGenre)
            {
                this.I3d = !0;
                break
            } var t;
        return this.dYf();
        this.I3d && (this.mYf(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal; this.Zln), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge; this.w3d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MonsterBeginBroken; this.P3d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSequenceCameraStatus; this.BPr); this.Gin = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom); this.c0y && (EventSystem_1.EventSystem.RemoveWithTarget(this.c0y, EventDefine_1.EEventName.CharHitLocal; this.Zln); this.c0y = void 0); t = this.Gin?.Entity; this.Gin?.Valid) && t && (this.c0y = t, EventSystem_1.EventSystem.AddWithTarget(this.c0y, EventDefine_1.EEventName.CharHitLocal; this.Zln)), !0
    }
    OnTick(t)
    {
        var e, i;
        0 !== this.kG0.length && (e = this.kG0.splice(0); i = this.GG0(e); this.OG0(i ?? this.FG0(e)))
    }
    OnEnd()
    {
        return this.I3d && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal; this.Zln), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge; this.w3d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MonsterBeginBroken; this.P3d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSequenceCameraStatus; this.BPr); this.c0y) && (EventSystem_1.EventSystem.RemoveWithTarget(this.c0y, EventDefine_1.EEventName.CharHitLocal; this.Zln); this.c0y = void 0);
        this.fYf();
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
            if (13 !== i?.SkillInfo?.SkillGenre)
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
        t && (e = t.TargetEntity; t = t.TargetSocket; this._se === e.Id ? (this.cdg !== t && (this.cdg = t; e.GetComponent(97)?.UpdateTargetSocket(this.cdg)); this.BCe(); this.tWr()) : (this._se && this.L3d(); this.WYf(e, t)))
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
        return t?.Id === e ? this.tRr?.SkillTargetSocket ?? "" : this.Nhv(t, i) ?? ""
    }
    Nhv(t, e)
    {
        if (!t || !e) return "";
        var i = t.GetComponent(3);
        if (!i?.LockOnParts.size) return "";
        var s;
        n = t.GetComponent(77);
        r = t.GetComponent(45);
        let a = Number.MAX_VALUE;
        h = "";
        for ([, s] of i.LockOnParts)
            if ((s.SoftLockValid || s.HardLockValid) && !r?.IgnoreSocketName.has(s.BoneNameString))
            {
                if (n && s.EnablePartName)
                {
                    var o = n.PartMapByBone.get(s.EnablePartName);
                    if (o && !o.Active) continue
                }
                var _;
                o = SkillUtils_1.SkillUtils.GetTargetSocketTransform(t, s.BoneNameString, 0, "破弱按钮", 2);
                o && (this.Fhv.FromUeVector(o.GetLocation()), (_ = Vector_1.Vector.DistSquared(e.HitPosition; this.Fhv)) < a) && (a = _; h = s.BoneNameString)
            } return h
    }
    NG0(t)
    {
        var e = t?.GetComponent(222);
        if (!t || !e?.HasTag(weaknessTag)) return !1;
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
        this.gYf(t), i && t.GetComponent(97)?.ShowWeaknessButton(this.cdg);
        this.Xte?.AddTag(activateButtonTag);
        this.tWr()
    }
    L3d(t = !0)
    {
        this.kG0.length = 0;
        this.CYf();
        this._se && (this.BCe(), t && (EntitySystem_1.EntitySystem.Get(this._se)?.GetComponent(97))?.HideWeaknessButton(); this.Xte?.RemoveTag(activateButtonTag); this._se = 0; this.cdg = "")
    }
    fdg(t, e, i, s)
    {
        for (const r of e)
        {
            var n = t.ListenForTagAddOrRemove(r, s);
            n && i.push(n)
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
        t = t.GetComponent(222);
        t && (this.fdg(t, targetForbiddenTags; this.z1g; this._Yf); this.uCg = t.ListenForTagAddOrRemove(weaknessTag; this.cCg))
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
    Djv()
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
};
RoleBreakWeaknessComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(98)], RoleBreakWeaknessComponent);
exports.RoleBreakWeaknessComponent = RoleBreakWeaknessComponent;
//# sourceMappingURL=RoleBreakWeaknessComponent.js.map
