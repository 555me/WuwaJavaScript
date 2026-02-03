"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var n, h = arguments.length,
        r = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(n = t[a]) && (r = (h < 3 ? n(r) : 3 < h ? n(e, i, r) : n(e, i)) || r);
    return 3 < h && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleBreakWeaknessComponent = exports.BREAK_WEAKNESS_BUTTON_CONFIG_ID = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../../Module/Phantom/PhantomUtil"),
    InputFunctionCommon_1 = require("../../Common/Component/Input/InputLayerFunction/InputFunctionCommon"),
    BREAK_WEAKNESS_DELAY = 3e3,
    weaknessTag = (exports.BREAK_WEAKNESS_BUTTON_CONFIG_ID = 2004, 1100879485),
    triggerTag = -1709334266,
    activateButtonTag = 1945673966,
    targetForbiddenTags = [2050198060, 501201e3, 1659230325, -149285150];
let RoleBreakWeaknessComponent = class RoleBreakWeaknessComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.tRr = void 0, this.bkr = void 0, this.Xte = void 0, this.I3d = !1, this.Gin = void 0, this.b3d = void 0, this._se = 0, this.udg = "", this.cdg = 0, this.kk1 = 0, this.ddg = 0, this.s_g = [], this._Cg = void 0, this.aYf = [], this.I2r = [], this.hYf = [], this.Zln = t => {
            var e = t.Target;
            this.R3d(e, t)
        }, this.w3d = (t, e, i, s) => {
            this.R3d(t)
        }, this.Zpe = t => {
            t || this.L3d()
        }, this.q2t = t => {
            t === this.Entity.Id && this.L3d()
        }, this.lYf = (t, e) => {
            e && this.L3d()
        }, this.uCg = (t, e) => {
            e || this.L3d()
        }, this.uYf = (t, e) => {
            e && this.L3d()
        }, this.P3d = t => {
            var e, i;
            t === this._se && this.I3d && (0, InputFunctionCommon_1.canResponseInput)(this.Entity) && !this.Dri() && (e = (t = EntitySystem_1.EntitySystem.Get(this._se))?.GetComponent(1)?.Owner, (i = new UE.GameplayEventData).Target = e, this.bkr.SendGameplayEventToActor(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(triggerTag), i), t && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.TriggerBreakWeakness, this.Entity, t, this.udg), this.L3d())
        }
    }
    OnStart() {
        this.tRr = this.Entity.GetComponent(42), this.bkr = this.Entity.GetComponent(18), this.Xte = this.Entity.GetComponent(217);
        for (const i of this.tRr.GetAllSkillId()) {
            var t = this.tRr.GetSkillInfo(i);
            if (13 === t?.SkillGenre) {
                this.I3d = !0;
                t = ConfigManager_1.ConfigManager.WorldConfig.GetLockOnConfig(t.SkillTarget.LockOnConfigId);
                this.cdg = t?.Distance ?? 0, this.kk1 = t?.UpDistance ?? 0, this.ddg = t?.DownDistance ?? 0;
                break
            }
        }
        var e;
        return this.cYf(), this.I3d && (this.dYf(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal, this.Zln), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge, this.w3d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleGoDown, this.q2t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MonsterBeginBroken, this.P3d), this.Gin = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom), e = this.Gin?.Entity) && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitLocal, this.Zln) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharHitLocal, this.Zln), !0
    }
    OnEnd() {
        return this.I3d && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharHitLocal, this.Zln), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharLimitDodge, this.w3d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleGoDown, this.q2t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MonsterBeginBroken, this.P3d), this.Gin?.Valid) && EventSystem_1.EventSystem.RemoveWithTarget(this.Gin.Entity, EventDefine_1.EEventName.CharHitLocal, this.Zln), this.mYf(), this.L3d(), !0
    }
    R3d(t, e) {
        if (this.Vti()) this.L3d();
        else {
            var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(this.Entity.Id, {
                    ParamType: 1
                })?.IsControl(),
                s = t?.GetComponent(217);
            if (i && s?.HasTag(weaknessTag)) {
                for (const n of targetForbiddenTags)
                    if (s.HasTag(n)) return;
                i = this.tRr?.CurrentSkill;
                if (13 !== i?.SkillInfo?.SkillGenre) {
                    var i = t?.GetComponent(0);
                    if (0 !== i?.GetMonsterMatchType()) {
                        if (e) {
                            i = e.DamageId;
                            if (!(ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(i))?.WeaknessLvl[0]) return
                        }
                        e && this.tRr?.SkillTarget?.Entity !== t || (i = this.tRr?.SkillTargetSocket ?? "", this._se === t?.Id ? (this.udg !== i && (this.udg = i, (t?.GetComponent(94))?.UpdateTargetSocket(this.udg)), this.BCe(), this.tWr()) : (this.udg = i, this.BCe() && this.L3d(), this.$Yf(t)))
                    }
                }
            }
        }
    }
    tWr() {
        this.b3d = TimerSystem_1.FlowTimeTimerSystem.Delay(() => {
            this.L3d()
        }, BREAK_WEAKNESS_DELAY)
    }
    BCe() {
        return !(!TimerSystem_1.FlowTimeTimerSystem.Has(this.b3d) || (TimerSystem_1.FlowTimeTimerSystem.Remove(this.b3d), this.b3d = void 0))
    }
    $Yf(t) {
        this._se = t.Id, this.fYf(t), t.GetComponent(94)?.ShowWeaknessButton(this.udg, this.cdg, this.kk1, this.ddg), this.Xte?.AddTag(activateButtonTag), this.tWr()
    }
    L3d() {
        this.gYf(), this._se && (this.BCe(), (EntitySystem_1.EntitySystem.Get(this._se)?.GetComponent(94))?.HideWeaknessButton(), this.Xte?.RemoveTag(activateButtonTag), this._se = 0, this.udg = "")
    }
    mdg(t, e, i, s) {
        for (const h of e) {
            var n = t.ListenForTagAddOrRemove(h, s);
            n && i.push(n)
        }
    }
    fdg(t) {
        if (0 !== t.length) {
            for (const e of t) e.EndTask();
            t.length = 0
        }
    }
    fYf(t) {
        this.gYf();
        t = t.GetComponent(217);
        t && (this.mdg(t, targetForbiddenTags, this.s_g, this.lYf), this._Cg = t.ListenForTagAddOrRemove(weaknessTag, this.uCg))
    }
    gYf() {
        this.fdg(this.s_g), this._Cg && (this._Cg.EndTask(), this._Cg = void 0)
    }
    cYf() {
        this.aYf.length = 0, this.I2r.length = 0;
        var t = ConfigManager_1.ConfigManager.SkillButtonConfig?.GetBehaviorCommonButtonConfig(exports.BREAK_WEAKNESS_BUTTON_CONFIG_ID);
        t && (this.aYf.push(...t.HiddenTags), this.I2r.push(...t.DisableTags))
    }
    Vti() {
        return this.Xte?.HasAnyTag(this.aYf) ?? !1
    }
    Dri() {
        return this.Xte?.HasAnyTag(this.I2r) ?? !1
    }
    dYf() {
        this.mYf(), this.Xte && 0 !== this.aYf.length && this.mdg(this.Xte, this.aYf, this.hYf, this.uYf)
    }
    mYf() {
        this.fdg(this.hYf)
    }
};
RoleBreakWeaknessComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(95)], RoleBreakWeaknessComponent), exports.RoleBreakWeaknessComponent = RoleBreakWeaknessComponent;
//# sourceMappingURL=RoleBreakWeaknessComponent.js.map