"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineReplayContext = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class ComboTimelineReplayContext
{
    constructor()
    {
        this.qAy = 0
    }
    GetMainControlEntityId()
    {
        return ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id
    }
    GetMainControlEntity()
    {
        return ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity
    }
    GetCurrentFrame()
    {
        return this.qAy
    }
    SetCurrentFrame(e)
    {
        this.qAy = e
    }
}
exports.ComboTimelineReplayContext = ComboTimelineReplayContext;
//# sourceMappingURL=ComboTimelineReplayContext.js.map
