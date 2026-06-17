"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ExpressionTreeModel = exports.builtinFuncMap = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    DAMAGE_EXPRESSION_CACHE = 100,
    builtinFunc = {
        EntityTagContainer: (e, t) => {
            var a = t?.GetComponent(221);
            if (a) return a.TagContainer;
            e.ErrorMsg?.push("获取实体TagContainer失败 实体ID" + t?.Id)
        },
        HasAnyTag: (e, t, a) => t && a ? t.HasAnyTag(a) : (e.ErrorMsg?.push("HasAnyTag函数执行失败: tagContainerA为空"), !1),
        HasAllTag: (e, t, a) => t && a ? t.HasAllTag(a) : (e.ErrorMsg?.push("HasAllTag函数执行失败: tagContainerA为空"), !1),
        ExecDamage: (e, t) => {
            if (0 === e.ContextType) {
                e.DamageParam.DamageDataId = t;
                var a = e.Victim.ExecuteBulletDamage(e.BulletEntityId, e.DamageParam, e.ContextId),
                    s = e.DamageResult;
                s.ToughResult += a.ToughResult, s.IsAddEnergy = s.IsAddEnergy || a.IsAddEnergy
            } else if (1 === e.ContextType) e.DamageParam.DamageDataId = BigInt(t), e.Victim.ExecuteBuffDamage(e
                .DamageParam, e.Payload, e.ContextId);
            else if (2 === e.ContextType) e.DamageParam.DamageDataId = BigInt(t), e.Victim.ExecuteBuffShareDamage(e
                .DamageParam, e.Payload, e.ExtraRate, e.ContextId);
            else {
                if (3 !== e.ContextType) return !1;
                e.DamageCb(t)
            }
            return !0
        },
        NotHasAnyTag: (e, t, a) => t && a ? t.NotHasAnyTag(a) : (e.ErrorMsg?.push(
            "NotHasAnyTag函数执行失败: tagContainerA为空"), !1),
        NotHasAllTag: (e, t, a) => t && a ? t.NotHasAllTag(a) : (e.ErrorMsg?.push(
            "NotHasAllTag函数执行失败: tagContainerA为空"), !1)
    };
exports.builtinFuncMap = new Map(Object.entries(builtinFunc));
class ExpressionTreeModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.LXc = new Map
    }
    OnClear() {
        return this.LXc.clear(), !0
    }
    Add(e, t) {
        this.LXc.set(e, t), this.LXc.size > DAMAGE_EXPRESSION_CACHE && void 0 !== (e = this.LXc.keys()
            .next()
            .value) && this.LXc.delete(e)
    }
    Get(e) {
        return this.LXc.get(e)
    }
}
exports.ExpressionTreeModel = ExpressionTreeModel;
//# sourceMappingURL=ExpressionTreeModel.js.map
