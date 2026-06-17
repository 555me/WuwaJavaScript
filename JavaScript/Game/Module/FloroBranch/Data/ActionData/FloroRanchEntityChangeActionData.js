"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchEntityChangeActionData = void 0;
const FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil");
FloroRanchActionBase_1 = require("./FloroRanchActionBase");
FloroRanchEntityActionData_1 = require("./FloroRanchEntityActionData");
class FloroRanchEntityChangeActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase
{

    constructor(t)
    {

        super(t);
        this.Fre = void 0;
        this.aCu = [];
        this.Fre = t
    }
    InitActionData(t)
    {

        this.aCu.length = 0;
        for (const i of t.llu)
        {

            var o = new FloroRanchEntityActionData_1.FloroRanchEntityActionData(i.nKn, i.hxs);
            this.aCu.push(o)
        }
    }
    async OnExecute()
    {

        if (this.InitActionData(this.Fre.xSu); this.IsIgnoreCasterAnim || await this.CasterEntity.GetUiItemComponent().PlayNormalAnim(), await this.WaitIfPause(), !this.IsExit())
        {

            var t = [];
            for (const o of this.aCu) t.push(this.w9u(o));
            await Promise.all(t)
        }
    }
    async w9u(t)
    {

        await t.ExecuteAction(), FloroRanchDebugLogUtil_1.FloroRanchDebugLogUtil.LogEntityChangeActionInfo(this.CasterEntity, t.OperateType, t.EntityData)
    }
}
exports.FloroRanchEntityChangeActionData = FloroRanchEntityChangeActionData;
//# sourceMappingURL=FloroRanchEntityChangeActionData.js.map
