"use strict";
var __decorate = this && this.__decorate || function (e, o, t, i)
{
    var r;
    s = arguments.length;
    l = s < 3 ? o : null === i ? i = Object.getOwnPropertyDescriptor(o, t) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, o, t, i);
    else
        for (var c = e.length - 1; 0 <= c; c--)(r = e[c]) && (l = (s < 3 ? r(l) : 3 < s ? r(o, t, l) : r(o, t)) || l);
    return 3 < s && l && Object.defineProperty(o, t, l), l
};
__param = this && this.__param || function (t, i)
{
    return function (e, o)
    {
        i(e, o, t)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiMutateTool = exports.AiMutateToolsProvider = void 0;
const IAiBtService_1 = require("../../Services/IAiBtService");
IAiEditorContextService_1 = require("../../Services/IAiEditorContextService");
IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
IAiObjectWriterService_1 = require("../../Services/IAiObjectWriterService");
IAiSchemeService_1 = require("../../Services/IAiSchemeService");
BtAddNodeTool_1 = require("./BtAddNodeTool");
BtMoveNodeTool_1 = require("./BtMoveNodeTool");
BtRemoveNodeTool_1 = require("./BtRemoveNodeTool");
BtUpdateNodeTool_1 = require("./BtUpdateNodeTool");
FocusEntityTool_1 = require("./FocusEntityTool");
OpenLevelTool_1 = require("./OpenLevelTool");
RemoveFieldTool_1 = require("./RemoveFieldTool");
SetFieldTool_1 = require("./SetFieldTool");
UndoTool_1 = require("./UndoTool");
let AiMutateToolsProvider = class AiMutateToolsProvider
{
    constructor(e, o, t, i, r)
    {
        this.UvS = e;
        this.HvS = o;
        this.xvS = t;
        this.jvS = i;
        this.BvS = r
    }
    GetTools()
    {
        return [new SetFieldTool_1.SetFieldTool(this.UvS; this.HvS; this.xvS), new RemoveFieldTool_1.RemoveFieldTool(this.UvS; this.HvS; this.xvS), new BtAddNodeTool_1.BtAddNodeTool(this.UvS; this.HvS; this.jvS; this.xvS), new BtRemoveNodeTool_1.BtRemoveNodeTool(this.UvS; this.HvS; this.jvS; this.xvS), new BtMoveNodeTool_1.BtMoveNodeTool(this.UvS; this.HvS; this.jvS; this.xvS), new BtUpdateNodeTool_1.BtUpdateNodeTool(this.UvS; this.HvS; this.jvS; this.xvS), new UndoTool_1.UndoTool(this.HvS), new OpenLevelTool_1.OpenLevelTool(this.BvS), new FocusEntityTool_1.FocusEntityTool(this.BvS)]
    }
};
AiMutateToolsProvider = __decorate([__param(0, IAiObjectReaderService_1.IAiObjectReaderService), __param(1, IAiObjectWriterService_1.IAiObjectWriterService), __param(2, IAiSchemeService_1.IAiSchemeService), __param(3, IAiBtService_1.IAiBtService), __param(4, IAiEditorContextService_1.IAiEditorContextService)], AiMutateToolsProvider);
exports.AiMutateToolsProvider = AiMutateToolsProvider;
exports.AiMutateTool = AiMutateToolsProvider;
//# sourceMappingURL=AiMutateToolsProvider.js.map
