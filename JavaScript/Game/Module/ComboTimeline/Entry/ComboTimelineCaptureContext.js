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
        this.EAy = e;
        this.kAy = 0;
        this.GAy = !1
    }
    Emit(e)
    {
        this.GAy || (this.kAy = Time_1.Time.Now; this.GAy = !0);
        var t = Math.round((Time_1.Time.Now - this.kAy) / ComboTimelineDefine_1.MS_PER_FRAME);
        return this.EAy.AddEntry(t, e), t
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
