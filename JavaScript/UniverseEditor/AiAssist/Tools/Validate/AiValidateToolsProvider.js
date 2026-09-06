"use strict";
var __decorate = this && this.__decorate || function (e, t, i, r)
{
    var o;
    c = arguments.length;
    l = c < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, t, i, r);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (l = (c < 3 ? o(l) : 3 < c ? o(t, i, l) : o(t, i)) || l);
    return 3 < c && l && Object.defineProperty(t, i, l), l
};
__param = this && this.__param || function (i, r)
{
    return function (e, t)
    {
        r(e, t, i)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiValidateTool = exports.AiValidateToolsProvider = void 0;
const DataCheckManager_1 = require("../../../EditorCommon/DataChecker/DataCheckManager");
IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
IAiObjectWriterService_1 = require("../../Services/IAiObjectWriterService");
IAiSchemeService_1 = require("../../Services/IAiSchemeService");
FixCheckResultItemTool_1 = require("./FixCheckResultItemTool");
FixTool_1 = require("./FixTool");
GetAllObjectCheckResultsTool_1 = require("./GetAllObjectCheckResultsTool");
GetObjectCheckResultByUidTool_1 = require("./GetObjectCheckResultByUidTool");
GetSchemeCheckRepairSkillTool_1 = require("./GetSchemeCheckRepairSkillTool");
ValidateTool_1 = require("./ValidateTool");
let AiValidateToolsProvider = class AiValidateToolsProvider
{
    constructor(e, t, i)
    {
        this.znS = e;
        this.asS = t;
        this.JnS = i
    }
    GetTools()
    {
        return [new ValidateTool_1.ValidateTool(this.znS; this.JnS), new FixTool_1.FixTool(this.znS; this.asS; this.JnS), new FixCheckResultItemTool_1.FixCheckResultItemTool(this.znS; this.asS; this.JnS; e => DataCheckManager_1.DataCheckManager.Instance.GetObjectCheckResultByUid(e)), new GetAllObjectCheckResultsTool_1.GetAllObjectCheckResultsTool, new GetObjectCheckResultByUidTool_1.GetObjectCheckResultByUidTool, new GetSchemeCheckRepairSkillTool_1.GetSchemeCheckRepairSkillTool]
    }
};
AiValidateToolsProvider = __decorate([__param(0, IAiObjectReaderService_1.IAiObjectReaderService), __param(1, IAiObjectWriterService_1.IAiObjectWriterService), __param(2, IAiSchemeService_1.IAiSchemeService)], AiValidateToolsProvider);
exports.AiValidateToolsProvider = AiValidateToolsProvider;
exports.AiValidateTool = AiValidateToolsProvider;
//# sourceMappingURL=AiValidateToolsProvider.js.map
