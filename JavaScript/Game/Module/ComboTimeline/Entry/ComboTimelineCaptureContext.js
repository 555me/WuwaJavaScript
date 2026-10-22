"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineCaptureContext = void 0;
const Time_1 = require("../../../../Core/Common/Time");
ModelManager_1 = require("../../../Manager/ModelManager");
ComboTimelineDefine_1 = require("../ComboTimelineDefine");
class ComboTimelineCaptureContext
{
    constructor(e)
    {
        this.Xqy = e;
        this.hOy = 0;
        this.lOy = !1
    }
    Emit(e)
    {
        this.lOy || (this.hOy = Time_1.Time.Now; this.lOy = !0);
        var t = Math.round((Time_1.Time.Now - this.hOy) / ComboTimelineDefine_1.MS_PER_FRAME);
        return this.Xqy.AddEntry(t, e), t
    }
    GetMainControlEntityId()
    {
        return ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id
    }
    GetMainControlEntity()
    {
        return ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity
    }
}
exports.ComboTimelineCaptureContext = ComboTimelineCaptureContext;
//# sourceMappingURL=ComboTimelineCaptureContext.js.map
