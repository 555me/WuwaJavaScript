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
        this.HnS = e?.DestroyEntityActor ?? (e =>
        {
            this.jnS(e)
        })
    }
    DestroyEntityActor(e)
    {
        this.HnS(e)
    }
    jnS(e)
    {
        (0, EditorLevelDataManager_1.isCurrentLevelRegistered)() && EditorLevelDataManager_1.EditorLevelDataManager.Instance.DestroyEntityActor(e)
    }
}
exports.AiUeObjectDeleterProvider = AiUeObjectDeleterProvider;
//# sourceMappingURL=AiUeObjectDeleterProvider.js.map
