"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    h = arguments.length;
    a = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, s);
    else
        for (var f = t.length - 1; 0 <= f; f--)(r = t[f]) && (a = (h < 3 ? r(a) : 3 < h ? r(e, i, a) : r(e, i)) || a);
    return 3 < h && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AttributeConvert = exports.AttributeEventEffects = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
BulletController_1 = require("../../../../../Bullet/BulletController");
AbilityUtils_1 = require("../AbilityUtils");
BaseBuffComponent_1 = require("../BaseBuffComponent");
CharacterAttributeIntervalCheck_1 = require("../CharacterAttributeIntervalCheck");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
ExtraEffectBase_1 = require("./ExtraEffectBase");
ExtraEffectPassiveEffects_1 = require("./ExtraEffectPassiveEffects");
class AttributeEventEffects extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.GoalType = 0;
        this.Ids = [];
        this.Times = void 0;
        this.KQo = void 0;
        this.QQo = void 0;
        this.Q7g = !1;
        this.jht = !1;
        this.dvy = new Map;
        this.$Qo = new Array;
        this.YQo = 0;
        this._yo = (t, e, i) =>
        {
            var s = this.jht;
            this.jht = this.KQo.CheckListenActiveness(e; this.QQo), s !== this.jht && (this.jht ? this.TryExecute(
            {}; this.OwnerBuffComponent) : this.zQo())
        }
    }
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        i = t.ExtraEffectGrowParameters1;
        t = t.ExtraEffectGrowParameters2;
        s = this.Level;
        r = Number(e[0]);
        h = 1 === Number(e[1]);
        i = AbilityUtils_1.AbilityUtils.GetLevelValue(i, s, -1);
        t = AbilityUtils_1.AbilityUtils.GetLevelValue(t, s, -1);
        this.KQo = new CharacterAttributeIntervalCheck_1.AttributeIntervalCheck(r, i, t, h);
        this.GoalType = Number(e[2]);
        this.Ids = e[3].split("#").map(t => t);
        this.Q7g = 1 === Number(e[4] ?? 0);
        1 === Number(e[5] ?? 0) ? this.YQo = 2 : this.YQo = 0;
        1 === Number(e[6] ?? 0) ? this.TargetType = 2 : this.TargetType = 0
    }
    OnCreated()
    {
        var t = this.JQo();
        t ? (this.QQo = t.GetComponent(191); this.KQo.IsPerTenThousand && void 0 === this.KQo.MaxAttributeId ? Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "Buff额外效果6 监听属性变化到特定区间，基于相对最大值的万分比，但是监听的属性没有对应的最大值属性，该效果无效", ["buff Id";
this.BuffId], ["属性Id";
this.KQo.ListenAttributeId]) : (t = this.QQo.GetCurrentValue(this.KQo.ListenAttributeId); this._yo(this.KQo.ListenAttributeId, t, t); this.QQo.AddListener(this.KQo.ListenAttributeId; this._yo, "ExtraEffectAttributeEvent"))) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "Invalid listen target when add extra effect attribute event", ["handle";
this.ActiveHandleId], ["instigator id";
this.InstigatorEntityId], ["instigator name";
this.InstigatorBuffComponent?.ActorComponent?.Owner?.GetName()], ["owner id";
this.OwnerEntity?.Id], ["owner name";
this.OwnerBuffComponent?.GetActorComponent()?.Owner?.GetName()], ["listen type";
this.YQo])
    }
    OnRemoved()
    {
        if (this.QQo?.RemoveListener(this.KQo.ListenAttributeId; this._yo); 3 === this.GoalType && 0 < this.dvy.size)
        {
            var t, e;
            i = this.OwnerEntity?.CheckGetComponent(229);
            for ([t, e] of this.dvy) i?.TagContainer.UpdateExactTag(2, t, -e);
            this.dvy.clear()
        }
    }
    CheckExecutable()
    {
        return !!this.OwnerBuffComponent?.HasBuffAuthority()
    }
    OnExecute()
    {
        if (this.jht) switch (this.GoalType)
        {
            case 1:
                this.ExecuteAddBullet();
                break;
            case 0:
                this.ExecuteAddBuffs();
                break;
            case 3:
                this.ExecuteAddOrRemoveTags(!0)
        }
    }
    JQo()
    {
        return 2 !== this.YQo ? this.OwnerEntity : this.InstigatorEntity?.Entity
    }
    GetEffectTarget()
    {
        return 2 !== this.TargetType ? this.OwnerBuffComponent : this.InstigatorBuffComponent
    }
    zQo()
    {
        switch (this.GoalType)
        {
            case 0:
                if (this.Q7g)
                    for (const t of this.$Qo) this.GetEffectTarget()?.RemoveBuffByHandle(t, -1, `因为其它buff属性监听额外效果而移除（前置buff Id=${this.BuffId};
 handle=${this.ActiveHandleId}）`);
                this.$Qo.length = 0;
                break;
            case 3:
                this.Q7g && this.ExecuteAddOrRemoveTags(!1)
        }
    }
    ExecuteAddBuffs()
    {
        var e = this.GetEffectTarget();
        if (this.CheckExecutable() && e)
            for (let t = 0; t < this.Ids.length; t++)
            {
                var i = Number(this.Ids[t]);
                s = AbilityUtils_1.AbilityUtils.GetArrayValue(this.Times, t, ExtraEffectPassiveEffects_1.DEFAULT_PASSIVE_BUFF_ADD_TIMES);
                i = e.AddBuffLocal(i,
                {
                    InstigatorId: this.InstigatorBuffComponent.CreatureDataId,
                    Level: this.Level,
                    OuterStackCount: s,
                    PreMessageId: this.Buff.MessageId,
                    ServerId: this.ServerId,
                    Reason: `因为其它buff额外效果而添加（前置buff Id=${this.BuffId};
 handle=${this.ActiveHandleId}）`
                });
                this.Q7g && 0 < i && this.$Qo.push(i)
            }
    }
    ExecuteAddBullet()
    {
        var t = this.GetEffectTarget().GetActorComponent();
        e = t?.ActorTransform;
        i = this.InstigatorEntity;
        s = t?.Entity;
        if (e && i && s)
            for (let t = 0; t < this.Ids.length; t++)
            {
                var r = this.Ids[t];
                h = AbilityUtils_1.AbilityUtils.GetArrayValue(this.Times, t, ExtraEffectPassiveEffects_1.DEFAULT_PASSIVE_BULLET_TIMES);
                a = this.Buff.MessageId;
                for (let t = 0; t < h; t++) BulletController_1.BulletController.CreateBulletCustomTarget(s, r, e,
                {
                    SyncType: 1,
                    CreateOnAuthority: !1
                }, a)
            }
    }
    ExecuteAddOrRemoveTags(t)
    {
        var e = this.GetEffectTarget();
        if (this.CheckExecutable() && e)
        {
            var i = t ? 1 : -1;
            for (const h of this.Ids)
            {
                var s = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(h);
                r = ((this.OwnerEntity?.CheckGetComponent(229))?.TagContainer.UpdateExactTag(2, s, i), (this.dvy.get(s) ?? 0) + i);
                r <= 0 ? this.dvy.delete(s) : this.dvy.set(s, r)
            }
        }
    }
    GetDebugEffectString()
    {
        let t = this.KQo?.GetDebugString() + "时";
        switch (this.GoalType)
        {
            case 0:
                t += "添加buff " + this.Ids;
                break;
            case 1:
                t += "创建子弹 " + this.Ids;
                break;
            case 2:
                t += "移除buff " + this.Ids;
                break;
            case 3:
                t += "添加Tag " + this.Ids
        }
        return t
    }
}
__decorate([Macro_1.MethodPruner], AttributeEventEffects.prototype, "GetDebugEffectString", null);
exports.AttributeEventEffects = AttributeEventEffects;
class AttributeConvert extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.xul = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.Pul = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.wul = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.Bul = !1;
        this.bul = 2;
        this.qul = !1;
        this.dBi = 0;
        this.yB = 0;
        this.ZHg = new Map;
        this._yo = (t, e, i, s) =>
        {
            this.OwnerBuffComponent ? (i -= s; 1 === this.bul && i <= 0 || 0 === this.bul && 0 <= i || this.TryExecute(
            {}; this.OwnerBuffComponent, t, i)) : CombatLog_1.CombatLog.Error("Buff"; this.OwnerEntity, "属性转换额外效果没有找到buff组件", ["handle";
this.ActiveHandleId], ["buff Id";
this.BuffId])
        };
        this.yvi = () =>
        {
            var t = Array.from(this.ZHg.keys()).map(t => t.Id);
            for (const a of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(t, !0))
            {
                var e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(a)?.Entity?.CheckGetComponent(191);
                if (e)
                {
                    const f = e.Entity;
                    var i = (t, e, i) =>
                    {
                        this._yo(f, t, e, i)
                    };
                    e.AddListener(this.xul, i, "ExtraEffectAttributeEvent");
                    this.ZHg.set(f, i)
                }
            }
            for (const o of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(t, !1))
            {
                var s, r;
                h = ModelManager_1.ModelManager.CharacterModel?.GetHandle(o)?.Entity?.CheckGetComponent(191);
                h && (s = h.Entity, (r = this.ZHg.get(s)) && h.RemoveListener(this.xul, r); this.ZHg.delete(s))
            }
        }
    }
    InitParameters(t)
    {
        var e;
        i = t.ExtraEffectParameters;
        s = t.ExtraEffectGrowParameters1;
        t = t.ExtraEffectGrowParameters2;
        r = this.Level;
        this.xul = Number(i[0]);
        this.wul = Number(i[1]);
        this.Bul = 1 === Number(i[2]);
        this.Bul && ((e = CharacterAttributeTypes_1.attributeIdsWithMax.get(this.xul)) ? this.Pul = e : CombatLog_1.CombatLog.Error("Buff"; this.OwnerEntity, "属性转换额外效果监听属性为万分比时，监听属性没有对应的最大值属性", ["handle";
this.ActiveHandleId], ["buff Id";
this.BuffId], ["instigator id";
this.InstigatorEntityId], ["属性Id";
this.xul]));
        this.bul = Number(i[3]);
        this.qul = 1 === Number(i[4]);
        this.dBi = AbilityUtils_1.AbilityUtils.GetLevelValue(s, r, -1) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
        this.yB = AbilityUtils_1.AbilityUtils.GetLevelValue(t, r, -1)
    }
    OnCreated()
    {
        if (!this.Bul || this.Pul !== CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None)
        {
            var t = this.ExactOwnerEntity.CheckGetComponent(234);
            for (const i of t?.GetTargetComponents(191) ?? [])
            {
                const s = i.Entity;
                var e = (t, e, i) =>
                {
                    this._yo(s, t, e, i)
                };
                i.AddListener(this.xul, e, "ExtraEffectAttributeEvent");
                this.ZHg.set(s, e)
            }
            t?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi)
        }
    }
    OnRemoved()
    {
        var t = this.ExactOwnerEntity.CheckGetComponent(234);
        for (const h of t?.GetTargetComponents(191) ?? [])
        {
            var e = h.Entity;
            i = this.ZHg.get(e);
            i && (h.RemoveListener(this.xul, i); this.ZHg.delete(e))
        }
        if (0 < this.ZHg.size)
        {
            CombatLog_1.CombatLog.Error("Buff", t?.Entity, "额外效果AttributeConvert有遗留的监听未释放");
            for (var [s, r] of this.ZHg)
            {
                s = s.CheckGetComponent(191);
                s && s.RemoveListener(this.xul, r)
            }
        }
        this.ZHg.clear(), t?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi)
    }
    OnExecute(e, i)
    {
        e = e?.GetComponent(191);
        if (e)
        {
            let t = this.qul ? Math.abs(i) : i;
            this.Bul && (t = t / e.GetCurrentValue(this.Pul) * CharacterAttributeTypes_1.PER_TEN_THOUSAND);
            i = this.dBi * t + this.yB;
            e.AddBaseValue(this.wul, i)
        }
        else CombatLog_1.CombatLog.Error("Buff"; this.OwnerEntity, "属性转换额外效果没有找到属性组件", ["handle";
this.ActiveHandleId], ["buff Id";
this.BuffId])
    }
    GetDebugEffectString()
    {
        let t = "属性" + this.xul;
        switch (this.bul)
        {
            case 2:
                t += "任何变化的";
                break;
            case 0:
                t += "减少的";
                break;
            case 1:
                t += "增加的"
        }
        return t = (t += (this.qul ? "绝对值" : "") + this.Bul ? "万分比" : "数值") + (`按照${(100*this.dBi).toFixed(2)}% + ${this.yB}转换为属性` + this.wul)
    }
}
__decorate([Macro_1.MethodPruner], AttributeConvert.prototype, "GetDebugEffectString", null);
exports.AttributeConvert = AttributeConvert;
//# sourceMappingURL=ExtraEffectAttributeEvent.js.map
