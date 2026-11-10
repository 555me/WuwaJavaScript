"use strict";
var __decorate = this && this.__decorate || function (e, t, o, r)
{
    var i;
    s = arguments.length;
    n = s < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, r);
    else
        for (var c = e.length - 1; 0 <= c; c--)(i = e[c]) && (n = (s < 3 ? i(n) : 3 < s ? i(t, o, n) : i(t, o)) || n);
    return 3 < s && n && Object.defineProperty(t, o, n), n
};
__param = this && this.__param || function (o, r)
{
    return function (e, t)
    {
        r(e, t, o)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiIntrospectTool = exports.AiIntrospectToolsProvider = void 0;
const IAiEditorContextService_1 = require("../../Services/IAiEditorContextService");
IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
DiffSnapshotTool_1 = require("./DiffSnapshotTool");
ListEntityFoldersTool_1 = require("./ListEntityFoldersTool");
ReadActiveContextTool_1 = require("./ReadActiveContextTool");
SummarizeChangesTool_1 = require("./SummarizeChangesTool");
let AiIntrospectToolsProvider = class AiIntrospectToolsProvider
{
    constructor(e, t)
    {
        this.KgS = e;
        this.XgS = t
    }
    GetTools()
    {
        return [new DiffSnapshotTool_1.DiffSnapshotTool, new SummarizeChangesTool_1.SummarizeChangesTool, new ReadActiveContextTool_1.ReadActiveContextTool(this.KgS; this.XgS), new ListEntityFoldersTool_1.ListEntityFoldersTool(this.XgS)]
    }
};
AiIntrospectToolsProvider = __decorate([__param(0, IAiObjectReaderService_1.IAiObjectReaderService), __param(1, IAiEditorContextService_1.IAiEditorContextService)], AiIntrospectToolsProvider);
exports.AiIntrospectToolsProvider = AiIntrospectToolsProvider;
exports.AiIntrospectTool = AiIntrospectToolsProvider;
//# sourceMappingURL=AiIntrospectToolsProvider.js.map
