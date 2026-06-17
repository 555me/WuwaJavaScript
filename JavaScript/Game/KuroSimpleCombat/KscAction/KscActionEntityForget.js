"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscActionEntityForget = void 0;
const KscActionBase_1 = require("./KscActionBase");
class KscActionEntityForget extends KscActionBase_1.KscActionBase
{
    constructor(t)
    {
        super(t)
    }
    async RunContent()
    {
        var t;
        s = this.KscCtrl.CurSubModel;
        s && ((t = s.GetLogicProxy(this.EntityId)) && s.KscEntities.delete(t), s.RemoveLogicProxy(this.EntityId));
        this.SetResult(), await this.Promise?.Promise
    }
}
exports.KscActionEntityForget = KscActionEntityForget;
//# sourceMappingURL=KscActionEntityForget.js.map
