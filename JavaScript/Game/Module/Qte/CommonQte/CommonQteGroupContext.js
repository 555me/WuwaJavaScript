"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonQteGroupContext = void 0;
const TimeUtil_1 = require("../../../Common/TimeUtil");
CommonQteContextBase_1 = require("./CommonQteContextBase");
class CommonQteGroupContext extends CommonQteContextBase_1.CommonQteContextBase
{

    constructor()
    {

        super();
        this.ContextMap = void 0;
        this.MainQteContext = void 0;
        this.OnContextFail = t =>
        {

            this.IsPending() && t && this.ContextMap?.has(t.QteId) && this.QteFail()
        };
        this.Type = 5
    }
    OnClear()
    {

        if (this.ContextMap)
        {

            for (const t of this.ContextMap.values()) t.Clear();
            this.ContextMap = void 0
        }
        this.MainQteContext = void 0
    }
    GetConfig()
    {

        return (this.MainQteContext || this).Config
    }
    OnQteSuccess()
    {

        if (this.ContextMap)
            for (const t of this.ContextMap.values()) t.QteSuccess()
    }
    OnQteFail()
    {

        if (this.ContextMap)
            for (const t of this.ContextMap.values()) t.QteFail()
    }
    CheckQteConditionMatch()
    {

        if (!this.ContextMap) return !0;
        let t = !0;
        var i = (this.GroupConfig?.ToleranceTime ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond;
        for (const o of this.ContextMap.values())
            if (!o.CheckQteConditionMatch() || !o.CheckQteSuccessInTime(i))
            {

                t = !1;
                break
            } return t
    }
    CheckQteConditionAndDoSuccess()
    {

        return !!this.CheckQteConditionMatch() && (this.QteSuccess(), !0)
    }
    AddContext(t, i, o)
    {

        this.ContextMap || (this.ContextMap = new Map);
        this.ContextMap.set(t, i), o && (this.MainQteContext = i)
    }
}
exports.CommonQteGroupContext = CommonQteGroupContext;
//# sourceMappingURL=CommonQteGroupContext.js.map
