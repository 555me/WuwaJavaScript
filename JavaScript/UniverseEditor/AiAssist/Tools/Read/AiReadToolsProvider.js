"use strict";
var __decorate = this && this.__decorate || function (e, i, r, o)
{
    var t;
    c = arguments.length;
    a = c < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, i, r, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(t = e[s]) && (a = (c < 3 ? t(a) : 3 < c ? t(i, r, a) : t(i, r)) || a);
    return 3 < c && a && Object.defineProperty(i, r, a), a
};
__param = this && this.__param || function (r, o)
{
    return function (e, i)
    {
        o(e, i, r)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiReadTool = exports.AiReadToolsProvider = void 0;
const IAiAkiExcelService_1 = require("../../Services/IAiAkiExcelService");
IAiBtService_1 = require("../../Services/IAiBtService");
IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
IAiSchemeService_1 = require("../../Services/IAiSchemeService");
QueryAkiExcelFieldValuesTool_1 = require("./QueryAkiExcelFieldValuesTool");
ReadBehaviorTreeTool_1 = require("./ReadBehaviorTreeTool");
ReadObjectListTool_1 = require("./ReadObjectListTool");
ReadObjectTool_1 = require("./ReadObjectTool");
ReadSchemeMetadataTool_1 = require("./ReadSchemeMetadataTool");
let AiReadToolsProvider = class AiReadToolsProvider
{
    constructor(e, i, r, o)
    {
        this.KgS = e;
        this.QgS = i;
        this.ofS = r;
        this.fIS = o
    }
    GetTools()
    {
        return [new ReadObjectTool_1.ReadObjectTool(this.KgS; this.QgS), new ReadBehaviorTreeTool_1.ReadBehaviorTreeTool(this.KgS; this.ofS), new ReadSchemeMetadataTool_1.ReadSchemeMetadataTool(this.QgS), new ReadObjectListTool_1.ReadObjectListTool(this.KgS), new QueryAkiExcelFieldValuesTool_1.QueryAkiExcelFieldValuesTool(this.KgS; this.fIS)]
    }
};
AiReadToolsProvider = __decorate([__param(0, IAiObjectReaderService_1.IAiObjectReaderService), __param(1, IAiSchemeService_1.IAiSchemeService), __param(2, IAiBtService_1.IAiBtService), __param(3, IAiAkiExcelService_1.IAiAkiExcelService)], AiReadToolsProvider);
exports.AiReadToolsProvider = AiReadToolsProvider;
exports.AiReadTool = AiReadToolsProvider;
//# sourceMappingURL=AiReadToolsProvider.js.map
