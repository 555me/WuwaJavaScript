"use strict";
var __decorate = this && this.__decorate || function (e, r, t, p)
{
    var a;
    i = arguments.length;
    o = i < 3 ? r : null === p ? p = Object.getOwnPropertyDescriptor(r, t) : p;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, r, t, p);
    else
        for (var n = e.length - 1; 0 <= n; n--)(a = e[n]) && (o = (i < 3 ? a(o) : 3 < i ? a(r, t, o) : a(r, t)) || o);
    return 3 < i && o && Object.defineProperty(r, t, o), o
};
__param = this && this.__param || function (t, p)
{
    return function (e, r)
    {
        p(e, r, t)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiAppearanceBlueprintToolsProvider = void 0;
const IAiAppearanceBlueprintService_1 = require("../../Services/IAiAppearanceBlueprintService");
CreateAppearanceBlueprintTool_1 = require("../Create/CreateAppearanceBlueprintTool");
DeleteAppearanceBlueprintTool_1 = require("../Delete/DeleteAppearanceBlueprintTool");
UpdateAppearanceBlueprintTool_1 = require("../Mutate/UpdateAppearanceBlueprintTool");
let AiAppearanceBlueprintToolsProvider = class AiAppearanceBlueprintToolsProvider
{
    constructor(e)
    {
        this.UQM = e
    }
    GetTools()
    {
        return [new CreateAppearanceBlueprintTool_1.CreateAppearanceBlueprintTool(this.UQM), new UpdateAppearanceBlueprintTool_1.UpdateAppearanceBlueprintTool(this.UQM), new DeleteAppearanceBlueprintTool_1.DeleteAppearanceBlueprintTool(this.UQM)]
    }
};
AiAppearanceBlueprintToolsProvider = __decorate([__param(0, IAiAppearanceBlueprintService_1.IAiAppearanceBlueprintService)], AiAppearanceBlueprintToolsProvider);
exports.AiAppearanceBlueprintToolsProvider = AiAppearanceBlueprintToolsProvider;
//# sourceMappingURL=AiAppearanceBlueprintToolsProvider.js.map
