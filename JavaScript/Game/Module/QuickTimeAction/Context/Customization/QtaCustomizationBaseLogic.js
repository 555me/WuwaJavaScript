"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QtaCustomizationBaseLogic = void 0;
class QtaCustomizationBaseLogic
{

    constructor()
    {

        this.QtaConfig = void 0;
        this.QtaContext = void 0;
        this.PassTime = 0
    }
    OnSetConfig(t, s, e)
    {}
    OnQtaStart()
    {}
    OnGetActions()
    {}
    GetProgress()
    {

        return 0
    }
    GetBgProgress(t = 0)
    {

        return 0
    }
    OnQtaResponse(t = 0)
    {}
    OnUpdateTime(t)
    {}
    CheckQtaCanEnd()
    {

        return !1
    }
    CheckIsValid()
    {

        return !1
    }
    OnPreEndQta()
    {

        !this.QtaContext || this.QtaContext.IsEnd() || (this.QtaContext.HasResult() ? this.QtaContext.SetQtaResult(this.QtaContext.PendingResultType) : this.QtaContext.SetQtaResult(this.CheckIsValid() ? 1 : 2))
    }
    OnQtaEnd(t = 0)
    {}
}
exports.QtaCustomizationBaseLogic = QtaCustomizationBaseLogic;
//# sourceMappingURL=QtaCustomizationBaseLogic.js.map
