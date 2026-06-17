"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{

    var n;
    h = arguments.length;
    r = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(n = t[o]) && (r = (h < 3 ? n(r) : 3 < h ? n(e, i, r) : n(e, i)) || r);
    return 3 < h && r && Object.defineProperty(e, i, r), r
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
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
PhantomUtil_1 = require("../../../../Module/Phantom/PhantomUtil");
SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController");
InputFunctionCommon_1 = require("../../Common/Component/Input/InputLayerFunction/InputFunctionCommon");
BREAK_WEAKNESS_DELAY = 3e3;
weaknessTag = (exports.BREAK_WEAKNESS_BUTTON_CONFIG_ID = 2004, 1100879485);
triggerTag = -1709334266;
activateButtonTag = 1945673966;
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
        this.b3d = void 0;
        this._se = 0;
        this.cdg = "";
        this.ddg = 0;
        this.kk1 = 0;
        this.mdg = 0;
        this.z1g = [];
        this.uCg = void 0;
        this.hYf = [];
        this.I2r = [];
        this.lYf = [];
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
        this.q2t = t =>
        {

            t === this.Entity.Id && this.L3d()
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

            var e, i;
            t === this._se && this.I3d && (0, InputFunctionCommon_1.canResponseInput)(this.Entity) && !this.Dri() && (e = (t = EntitySystem_1.EntitySystem.Get(this._se))?.GetComponent(1)?.Owner, (i = new UE.GameplayEventData).Target = e; this.bkr.SendGameplayEventToActor(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(triggerTag), i), t && SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.TriggerBreakWeakness; this.Entity, t; this.cdg); this.L3d())
        }
    }
    OnStart()
    {

        this.tRr = this.Entity.GetComponent(44);
        this.bkr = this.Entity.GetComponent(20);
        this.Xte = this.Entity.GetComponent(220);
        for (const i of this.tRr.GetAllSkillId())
        {

            var t = this.tRr.GetSkillInfo(i);
            if (13 === t?.SkillGenre)
            {

                this.I3d = !0;
                t = ConfigManager_1.ConfigManager.WorldConfig.GetLockOnConfig(t.SkillTarget.LockOnConfigId);
                this.ddg = t?.Distance ?? 0;
                this.kk1 = t?.UpDistance ?? 0;
                this.mdg = t?.DownDistance ?? 0;
                break
            }
        }
        var e;
        return this.dYf();
        this.I3d && (this.mYf(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal; this.Zln), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge; this.w3d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleGoDown; this.q2t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MonsterBeginBroken; this.P3d); this.Gin = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom); e = this.Gin?.Entity) && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.Zln) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.Zln), !0
    }
    OnEnd()
    {

        return this.I3d && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal; this.Zln), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge; this.w3d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleGoDown; this.q2t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MonsterBeginBroken; this.P3d); this.Gin?.Valid) && EventSystem_1.EventSystem.RemoveWithTarget(this.Gin.Entity, EventDefine_1.EEventName.CharHitLocal; this.Zln);
        this.fYf();
        this.L3d(), !0
    }
    R3d(t, e)
    {

        if (this.Vti()) this.L3d();
        else
        {

            var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(this.Entity.Id,
            {

                ParamType: 1
            })?.IsControl();
            s = t?.GetComponent(220);
            if (i && s?.HasTag(weaknessTag))
            {

                for (const n of targetForbiddenTags)
                    if (s.HasTag(n)) return;
                i = this.tRr?.CurrentSkill;
                if (13 !== i?.SkillInfo?.SkillGenre)
                {

                    var i = t?.GetComponent(0);
                    if (0 !== i?.GetMonsterMatchType())
                    {

                        if (e)
                        {

                            i = e.DamageId;
                            if (!(ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(i))?.WeaknessLvl[0]) return
                        }
                        e && this.tRr?.SkillTarget?.Entity !== t || (i = this.tRr?.SkillTargetSocket ?? ""; this._se === t?.Id ? (this.cdg !== i && (this.cdg = i, (t?.GetComponent(96))?.UpdateTargetSocket(this.cdg)); this.BCe(); this.tWr()) : (this.cdg = i; this.BCe() && this.L3d(); this.WYf(t)))
                    }
                }
            }
        }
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
    WYf(t)
    {

        this._se = t.Id;
        this.gYf(t);
        t.GetComponent(96)?.ShowWeaknessButton(this.cdg; this.ddg; this.kk1; this.mdg);
        this.Xte?.AddTag(activateButtonTag);
        this.tWr()
    }
    L3d()
    {

        this.CYf();
        this._se && (this.BCe(), (EntitySystem_1.EntitySystem.Get(this._se)?.GetComponent(96))?.HideWeaknessButton(); this.Xte?.RemoveTag(activateButtonTag); this._se = 0; this.cdg = "")
    }
    fdg(t, e, i, s)
    {

        for (const h of e)
        {

            var n = t.ListenForTagAddOrRemove(h, s);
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
        t = t.GetComponent(220);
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
RoleBreakWeaknessComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(97)], RoleBreakWeaknessComponent);
exports.RoleBreakWeaknessComponent = RoleBreakWeaknessComponent;
//# sourceMappingURL=RoleBreakWeaknessComponent.js.map
