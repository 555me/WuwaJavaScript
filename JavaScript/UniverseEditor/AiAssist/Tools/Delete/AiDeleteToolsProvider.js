"use strict";
var __decorate = this && this.__decorate || function (e, t, o, l)
{
    var i;
    r = arguments.length;
    s = r < 3 ? t : null === l ? l = Object.getOwnPropertyDescriptor(t, o) : l;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, l);
    else
        for (var n = e.length - 1; 0 <= n; n--)(i = e[n]) && (s = (r < 3 ? i(s) : 3 < r ? i(t, o, s) : i(t, o)) || s);
    return 3 < r && s && Object.defineProperty(t, o, s), s
};
__param = this && this.__param || function (o, l)
{
    return function (e, t)
    {
        l(e, t, o)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiDeleteToolsProvider = void 0;
const IAiObjectDeleterService_1 = require("../../Services/IAiObjectDeleterService");
IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
DeleteBehaviorTreeFragmentTool_1 = require("./DeleteBehaviorTreeFragmentTool");
DeleteEntityBundleTool_1 = require("./DeleteEntityBundleTool");
DeleteEntityTemplateTool_1 = require("./DeleteEntityTemplateTool");
DeleteEntityTool_1 = require("./DeleteEntityTool");
DeleteFlowListTool_1 = require("./DeleteFlowListTool");
DeleteFlowStateTool_1 = require("./DeleteFlowStateTool");
DeleteFlowTool_1 = require("./DeleteFlowTool");
DeleteLevelPlayTool_1 = require("./DeleteLevelPlayTool");
DeleteQuestTool_1 = require("./DeleteQuestTool");
let AiDeleteToolsProvider = class AiDeleteToolsProvider
{
    constructor(e, t)
    {
        this.nsS = e;
        this.znS = t
    }
    GetTools()
    {
        return [new DeleteEntityTool_1.DeleteEntityTool(this.nsS; this.znS), new DeleteEntityTemplateTool_1.DeleteEntityTemplateTool(this.nsS; this.znS), new DeleteQuestTool_1.DeleteQuestTool(this.nsS; this.znS), new DeleteLevelPlayTool_1.DeleteLevelPlayTool(this.nsS; this.znS), new DeleteFlowListTool_1.DeleteFlowListTool(this.nsS), new DeleteFlowTool_1.DeleteFlowTool(this.nsS), new DeleteFlowStateTool_1.DeleteFlowStateTool(this.nsS), new DeleteEntityBundleTool_1.DeleteEntityBundleTool(this.nsS), new DeleteBehaviorTreeFragmentTool_1.DeleteBehaviorTreeFragmentTool(this.nsS)]
    }
};
AiDeleteToolsProvider = __decorate([__param(0, IAiObjectDeleterService_1.IAiObjectDeleterService), __param(1, IAiObjectReaderService_1.IAiObjectReaderService)], AiDeleteToolsProvider);
exports.AiDeleteToolsProvider = AiDeleteToolsProvider;
//# sourceMappingURL=AiDeleteToolsProvider.js.map
