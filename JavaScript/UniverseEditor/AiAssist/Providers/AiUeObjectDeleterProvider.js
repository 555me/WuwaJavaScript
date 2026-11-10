"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiUeObjectDeleterProvider = void 0;
const EditorLevelDataManager_1 = require("../../Editor/Common/EditorLevelDataManager");
class AiUeObjectDeleterProvider
{
    constructor(e)
    {
        this.qgS = e?.DestroyEntityActor ?? (e =>
        {
            this.FgS(e)
        })
    }
    DestroyEntityActor(e)
    {
        this.qgS(e)
    }
    FgS(e)
    {
        (0, EditorLevelDataManager_1.isCurrentLevelRegistered)() && EditorLevelDataManager_1.EditorLevelDataManager.Instance.DestroyEntityActor(e)
    }
}
exports.AiUeObjectDeleterProvider = AiUeObjectDeleterProvider;
//# sourceMappingURL=AiUeObjectDeleterProvider.js.map
