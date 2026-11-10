"use strict";
var __decorate = this && this.__decorate || function (e, t, r, i)
{
    var o;
    a = arguments.length;
    s = a < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, r, i);
    else
        for (var l = e.length - 1; 0 <= l; l--)(o = e[l]) && (s = (a < 3 ? o(s) : 3 < a ? o(t, r, s) : o(t, r)) || s);
    return 3 < a && s && Object.defineProperty(t, r, s), s
};
__param = this && this.__param || function (r, i)
{
    return function (e, t)
    {
        i(e, t, r)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiCreateToolsProvider = void 0;
const Util_1 = require("../../../Common/Misc/Util");
EntityTemplateManager_1 = require("../../../EditorCommon/EntityTemplateManager");
LevelDataManager_1 = require("../../../EditorCommon/LevelDataManager");
LevelPlayManager_1 = require("../../../EditorCommon/LevelPlayManager");
EntityIdGeneratorHub_1 = require("../../../EditorCommon/Operations/EntityIdGeneratorHub");
QuestManager_1 = require("../../../EditorCommon/QuestManager");
IAiEditorContextService_1 = require("../../Services/IAiEditorContextService");
IAiObjectCreatorService_1 = require("../../Services/IAiObjectCreatorService");
IAiObjectDeleterService_1 = require("../../Services/IAiObjectDeleterService");
IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
IAiObjectWriterService_1 = require("../../Services/IAiObjectWriterService");
IAiSchemeService_1 = require("../../Services/IAiSchemeService");
CreateEntityTool_1 = require("./CreateEntityTool");
CreateFlowListTool_1 = require("./CreateFlowListTool");
CreateFlowStateTool_1 = require("./CreateFlowStateTool");
CreateFlowTool_1 = require("./CreateFlowTool");
CreateLevelPlayTool_1 = require("./CreateLevelPlayTool");
CreateQuestTool_1 = require("./CreateQuestTool");
let AiCreateToolsProvider = class AiCreateToolsProvider
{
    constructor(e, t, r, i, o, a, s)
    {
        this.WgS = e;
        this.KgS = t;
        this.rfS = r;
        this.tfS = i;
        this.QgS = o;
        this.XgS = a;
        this.GetTools = () => [new CreateEntityTool_1.CreateEntityTool(this.WgS; this.KgS; this.rfS; this.tfS; this.QgS; this.XgS,
        {
            LdmHub: this.mgS,
            TemplateMgr: this.ggS,
            EntityIdGenHub: this.pgS
        }), new CreateQuestTool_1.CreateQuestTool(this.WgS; this.KgS; this.QgS; this.YgS; this.zgS; this.JgS; this.eXn), new CreateLevelPlayTool_1.CreateLevelPlayTool(this.WgS; this.KgS; this.QgS; this.YgS; this.ZgS; this.JgS; this.eXn), new CreateFlowListTool_1.CreateFlowListTool(this.WgS; this.KgS; this.QgS), new CreateFlowTool_1.CreateFlowTool(this.WgS; this.KgS; this.QgS), new CreateFlowStateTool_1.CreateFlowStateTool(this.WgS; this.KgS; this.QgS)];
        this.YgS = e =>
        {
            return "string" == typeof e && 0 < (e = e.trim()).length ? e : void 0
        };
        this.zgS = e => this.ugS.QuestListItems.map(e => (
        {
            Path: e.Path,
            Label: e.Path,
            Source: "QuestManager",
            Description: e.Path
        }));
        this.ZgS = e => this.cgS.LevelPlayLists.map(e => (
        {
            Path: e.Path,
            Label: e.Name || e.Path,
            Source: "LevelPlayManager",
            Description: e.Path
        }));
        this.JgS = (e, t, r, i) => (
        {
            Success: !1,
            Error:
            {
                Code: "NEED_MORE_CONTEXT",
                Message: `缺少 ${t}；请调用 MCP 顶层工具 ue_ask_user 让用户指定${i}列表文件，再用所选路径重试 ${e}。`,
                Details:
                {
                    ToolName: e,
                    ArgumentName: t,
                    Candidates: r
                }
            }
        });
        this.eXn = () => (0, Util_1.getWorkspaceBranch)();
        this.ugS = s?.QuestMgr ?? QuestManager_1.QuestManager.Instance;
        this.cgS = s?.LevelPlayMgr ?? LevelPlayManager_1.LevelPlayManager.Instance;
        this.mgS = s?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.ggS = s?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.pgS = s?.EntityIdGenHub ?? EntityIdGeneratorHub_1.EntityIdGeneratorHub.Instance
    }
};
AiCreateToolsProvider = __decorate([__param(0, IAiObjectCreatorService_1.IAiObjectCreatorService), __param(1, IAiObjectReaderService_1.IAiObjectReaderService), __param(2, IAiObjectWriterService_1.IAiObjectWriterService), __param(3, IAiObjectDeleterService_1.IAiObjectDeleterService), __param(4, IAiSchemeService_1.IAiSchemeService), __param(5, IAiEditorContextService_1.IAiEditorContextService)], AiCreateToolsProvider);
exports.AiCreateToolsProvider = AiCreateToolsProvider;
//# sourceMappingURL=AiCreateToolsProvider.js.map
