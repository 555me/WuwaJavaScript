"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExpressionTreeModel = exports.builtinFuncMap = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
CharacterAttributeTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
DAMAGE_EXPRESSION_CACHE = 100;
builtinFunc = {
    EntityTagContainer: (t, e) =>
    {
        var r = e?.GetComponent(222);
        if (r) return r.TagContainer;
        t.ErrorMsg?.push("获取实体TagContainer失败 实体ID" + e?.Id)
    },
    GetAttr: (t, e, r) =>
    {
        var a;
        return e?.GetComponent ? (a = Number(r), isNaN(a) || a <= CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None || a >= CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX ? (t.ErrorMsg?.push("GetAttr函数执行失败: attrId不合法 " + r), 0) : (r = e.GetComponent(187)) ? Math.floor(r.GetCurrentValue(a) ?? 0) : (t.ErrorMsg?.push("GetAttr函数执行失败: 获取实体属性组件失败 实体ID" + e.Id), 0)) : (t.ErrorMsg?.push("GetAttr函数执行失败: entity为空或不是有效实体"), 0)
    },
    HasAnyTag: (t, e, r) => e && r ? e.HasAnyTag(r) : (t.ErrorMsg?.push("HasAnyTag函数执行失败: tagContainerA为空"), !1),
    HasAllTag: (t, e, r) => e && r ? e.HasAllTag(r) : (t.ErrorMsg?.push("HasAllTag函数执行失败: tagContainerA为空"), !1),
    ExecDamage: (t, e) =>
    {
        if (0 === t.ContextType)
        {
            t.DamageParam.DamageDataId = e;
            var r = t.Victim.ExecuteBulletDamage(t.BulletEntityId, t.DamageParam, t.ContextId);
            a = t.DamageResult;
            a.ToughResult += r.ToughResult;
            a.IsAddEnergy = a.IsAddEnergy || r.IsAddEnergy
        }
        else if (1 === t.ContextType) t.DamageParam.DamageDataId = BigInt(e), t.Victim.ExecuteBuffDamage(t.DamageParam, t.Payload, t.ContextId);
        else if (2 === t.ContextType) t.DamageParam.DamageDataId = BigInt(e), t.Victim.ExecuteBuffShareDamage(t.DamageParam, t.Payload, t.ExtraRate, t.ContextId);
        else
        {
            if (3 !== t.ContextType) return !1;
            t.DamageCb(e)
        }
        return !0
    },
    NotHasAnyTag: (t, e, r) => e && r ? e.NotHasAnyTag(r) : (t.ErrorMsg?.push("NotHasAnyTag函数执行失败: tagContainerA为空"), !1),
    NotHasAllTag: (t, e, r) => e && r ? e.NotHasAllTag(r) : (t.ErrorMsg?.push("NotHasAllTag函数执行失败: tagContainerA为空"), !1)
};
exports.builtinFuncMap = new Map(Object.entries(builtinFunc));
class ExpressionTreeModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.LXc = new Map
    }
    OnClear()
    {
        return this.LXc.clear(), !0
    }
    Add(t, e)
    {
        this.LXc.set(t, e);
        this.LXc.size > DAMAGE_EXPRESSION_CACHE && void 0 !== (t = this.LXc.keys().next().value) && this.LXc.delete(t)
    }
    Get(t)
    {
        return this.LXc.get(t)
    }
}
exports.ExpressionTreeModel = ExpressionTreeModel;
//# sourceMappingURL=ExpressionTreeModel.js.map
