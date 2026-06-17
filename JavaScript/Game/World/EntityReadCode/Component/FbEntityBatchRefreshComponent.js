"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbEntityBatchRefreshComponent = void 0;
const UnionEntityBatchRefreshHelper_1 = require("./UnionEntityBatchRefreshHelper");
FbConditionGroup_1 = require("../Condition/FbConditionGroup");
class FbEntityBatchRefreshComponent
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.q_h = !1;
        this.k_h = !1;
        this.fw1 = !1;
        this.gw1 = void 0;
        this.Cw1 = !1;
        this.pw1 = void 0;
        this.vw1 = !1;
        this.yw1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbEntityBatchRefreshComponent(t)
    }
    get Disabled()
    {

        return this.q_h || (this.q_h = !0; this.k_h = this.FbDataInternal.disabled());
        this.k_h
    }
    get StartCondition()
    {

        return this.fw1 || (this.fw1 = !0; this.gw1 = FbConditionGroup_1.FbConditionGroup.Create(this.FbDataInternal.startCondition()));
        this.gw1
    }
    get EndCondition()
    {

        return this.Cw1 || (this.Cw1 = !0; this.pw1 = FbConditionGroup_1.FbConditionGroup.Create(this.FbDataInternal.endCondition()));
        this.pw1
    }
    get EntityBatchRefresh()
    {

        var t, i;
        return !this.vw1 && (this.vw1 = !0; t = this.FbDataInternal.entityBatchRefreshType(); i = UnionEntityBatchRefreshHelper_1.UnionEntityBatchRefreshHelper.GetUnionEntityBatchRefreshObject(t)) && (this.yw1 = UnionEntityBatchRefreshHelper_1.UnionEntityBatchRefreshHelper.ReadUnionEntityBatchRefresh(t; this.FbDataInternal.entityBatchRefresh(i)));
        this.yw1
    }
}
exports.FbEntityBatchRefreshComponent = FbEntityBatchRefreshComponent;
//# sourceMappingURL=FbEntityBatchRefreshComponent.js.map
