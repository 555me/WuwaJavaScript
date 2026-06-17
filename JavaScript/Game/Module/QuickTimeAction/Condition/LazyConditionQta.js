"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LazyConditionQta = void 0;
const QtaDefine_1 = require("../QtaDefine"),
    LazyConditionBase_1 = require("./LazyConditionBase"),
    LazyConditionDefine_1 = require("./LazyConditionDefine");
class LazyConditionQta extends LazyConditionBase_1.LazyConditionBase {
    SetQtaCondition(i, n, e, o = !0) {
        var t = new LazyConditionDefine_1.CfgLazyConditionGroup;
        t.ConditionFormula = i.Formula, t.PayloadId = e;
        for (let e = 0; e < i.Contents.Num(); e++) {
            var a, r = i.Contents.Get(e);
            if (r)
                if (0 === r.ConditionType)
                    for (let e = 0; e < n.BaseConfig.InputConfig.Num(); e++) {
                        var d = n.BaseConfig.InputConfig.Get(e),
                            s = new LazyConditionDefine_1.CfgLazyConditionForInput;
                        s.InitForQta(QtaDefine_1.QtaActionNames.Get(d.Action), r), t.ConditionGroup.push(s)
                    } else 1 === r.ConditionType ? ((a = new LazyConditionDefine_1.CfgLazyConditionForTag)
                        .InitForQta(r), t.ConditionGroup.push(a)) : 2 === r.ConditionType && ((a =
                            new LazyConditionDefine_1.CfgLazyConditionForEntityEvent)
                        .InitForQta(r), t.ConditionGroup.push(a))
        }
        super.SetCondition(t, o)
    }
}
exports.LazyConditionQta = LazyConditionQta;
//# sourceMappingURL=LazyConditionQta.js.map
