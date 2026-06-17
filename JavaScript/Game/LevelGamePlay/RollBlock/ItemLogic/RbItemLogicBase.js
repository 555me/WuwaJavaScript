"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RbItemLogicBase = void 0;
class RbItemLogicBase
{

    constructor(t)
    {

        this.Owner = void 0;
        this.NeedUpdate = !1;
        this.Owner = t;
        this.NeedUpdate = this.Update !== RbItemLogicBase.prototype.Update
    }
    Start(t)
    {}
    End()
    {}
    Update(t)
    {}
    OnRbItemUpdate(t)
    {}
    OnStateChange(t)
    {}
}
exports.RbItemLogicBase = RbItemLogicBase;
//# sourceMappingURL=RbItemLogicBase.js.map
