"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ListEntityFoldersTool = void 0;
class ListEntityFoldersTool
{
    constructor(e)
    {
        this.BvS = e;
        this.Definition = {
            Name: "list_entity_folders",
            Description: "列出指定关卡当前所有大纲目录路径（实体 EdFolderPath 与大纲缓存目录并集，去重后字典序）。【用途】create_entity 指定 FolderPath 前先查已有目录，精确命中则复用、多个疑似则问用户，避免重复同名目录。LevelId 缺省时回退当前编辑器打开的关卡。只读无副作用。",
            Category: "introspect",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    LevelId:
                    {
                        Type: "number",
                        Description: "可选；目标关卡 Id。缺省时回退当前编辑器打开的关卡"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "{ LevelId, FolderPaths: string[] }"
            }
        }
    }
    Execute(e)
    {
        let t = void 0 === e.LevelId ? void 0 : Number(e.LevelId);
        return void 0 !== (t = void 0 !== t && Number.isFinite(t) ? t : this.BvS.GetCurrentLevelId()) && Number.isFinite(t) ? (e = this.BvS.ListEntityFolders(t),
        {
            Success: !0,
            Data:
            {
                LevelId: t,
                FolderPaths: e
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: []
            }
        }) :
        {
            Success: !1,
            Error:
            {
                Code: "NEED_LEVEL",
                Message: "无法确定关卡 Id：请显式传 LevelId，或先在编辑器中打开目标关卡"
            }
        }
    }
}
exports.ListEntityFoldersTool = ListEntityFoldersTool;
//# sourceMappingURL=ListEntityFoldersTool.js.map
