"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiObjectWriterProvider = void 0;
const Util_1 = require("../../Common/Misc/Util");
EditorObjectRelationManager_1 = require("../../EditorCommon/EditorObjectRelationManager");
EditorObjectWriter_1 = require("../../EditorCommon/Operations/EditorObjectWriter");
class AiObjectWriterProvider
{
    SaveObject(e, t)
    {
        (0, EditorObjectWriter_1.saveEditorObjectWithReferenceUpdate)(e, t)
    }
    CreateSnapshot(e, t)
    {
        var r = EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjByUid(e)?.Obj;
        if (r) return {
            OperationId: "snap_" + Date.now(),
            Timestamp: Date.now(),
            ObjectUid: e,
            Data: (0, Util_1.deepCopyData)(r),
            Description: t
        };
        throw new Error(`CreateSnapshot: 对象 ${e} 不存在`)
    }
    RestoreSnapshot(e)
    {
        this.SaveObject(e.Data, e.ObjectUid)
    }
}
exports.AiObjectWriterProvider = AiObjectWriterProvider;
//# sourceMappingURL=AiObjectWriterProvider.js.map
