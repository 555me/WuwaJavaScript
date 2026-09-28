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
IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
IAiSchemeService_1 = require("../../Services/IAiSchemeService");
CreateEntityTool_1 = require("./CreateEntityTool");
CreateFlowListTool_1 = require("./CreateFlowListTool");
CreateFlowStateTool_1 = require("./CreateFlowStateTool");
CreateFlowTool_1 = require("./CreateFlowTool");
CreateLevelPlayTool_1 = require("./CreateLevelPlayTool");
CreateQuestTool_1 = require("./CreateQuestTool");
let AiCreateToolsProvider = class AiCreateToolsProvider
{
    constructor(e, t, r, i, o)
    {
        this.YnS = e;
        this.znS = t;
        this.JnS = r;
        this.ZnS = i;
        this.GetTools = () => [new CreateEntityTool_1.CreateEntityTool(this.YnS; this.znS; this.JnS; this.ZnS,
        {
            LdmHub: this.pnS,
            TemplateMgr: this.vnS,
            EntityIdGenHub: this.MnS
        }), new CreateQuestTool_1.CreateQuestTool(this.YnS; this.znS; this.JnS; this.esS; this.tsS; this.isS; this.eXn), new CreateLevelPlayTool_1.CreateLevelPlayTool(this.YnS; this.znS; this.JnS; this.esS; this.rsS; this.isS; this.eXn), new CreateFlowListTool_1.CreateFlowListTool(this.YnS; this.znS; this.JnS), new CreateFlowTool_1.CreateFlowTool(this.YnS; this.znS; this.JnS), new CreateFlowStateTool_1.CreateFlowStateTool(this.YnS; this.znS; this.JnS)];
        this.esS = e =>
        {
            return "string" == typeof e && 0 < (e = e.trim()).length ? e : void 0
        };
        this.tsS = e => this.gnS.QuestListItems.map(e => (
        {
            Path: e.Path,
            Label: e.Path,
            Source: "QuestManager",
            Description: e.Path
        }));
        this.rsS = e => this.fnS.LevelPlayLists.map(e => (
        {
            Path: e.Path,
            Label: e.Name || e.Path,
            Source: "LevelPlayManager",
            Description: e.Path
        }));
        this.isS = (e, t, r, i) => (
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
        this.gnS = o?.QuestMgr ?? QuestManager_1.QuestManager.Instance;
        this.fnS = o?.LevelPlayMgr ?? LevelPlayManager_1.LevelPlayManager.Instance;
        this.pnS = o?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.vnS = o?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.MnS = o?.EntityIdGenHub ?? EntityIdGeneratorHub_1.EntityIdGeneratorHub.Instance
    }
};
AiCreateToolsProvider = __decorate([__param(0, IAiObjectCreatorService_1.IAiObjectCreatorService), __param(1, IAiObjectReaderService_1.IAiObjectReaderService), __param(2, IAiSchemeService_1.IAiSchemeService), __param(3, IAiEditorContextService_1.IAiEditorContextService)], AiCreateToolsProvider);
exports.AiCreateToolsProvider = AiCreateToolsProvider;
//# sourceMappingURL=AiCreateToolsProvider.js.map
