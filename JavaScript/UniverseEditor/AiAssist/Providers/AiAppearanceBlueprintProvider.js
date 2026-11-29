"use strict";
var __decorate = this && this.__decorate || function (e, t, r, i)
{
    var a;
    n = arguments.length;
    o = n < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, r, i);
    else
        for (var s = e.length - 1; 0 <= s; s--)(a = e[s]) && (o = (n < 3 ? a(o) : 3 < n ? a(t, r, o) : a(t, r)) || o);
    return 3 < n && o && Object.defineProperty(t, r, o), o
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
exports.AiAppearanceBlueprintProvider = void 0;
const Log_1 = require("../../Common/Misc/Log");
ModelConfigManager_1 = require("../../Editor/Common/ModelConfigManager");
EntityTemplateManager_1 = require("../../EditorCommon/EntityTemplateManager");
IAiBlueprintAssetService_1 = require("../Services/IAiBlueprintAssetService");
IAiEditorContextService_1 = require("../Services/IAiEditorContextService");
AssetPathUtil_1 = require("../Tools/Shared/AssetPathUtil");
APPEARANCE_BP_ALLOWED_ROOT = "/Game/Aki/UniverseEditor/Entity/";

function ok(e)
{
    return {
        Ok: !0,
        Result: e
    }
}

function fail(e, t, r)
{
    return {
        Ok: !1,
        Error:
        {
            Code: e,
            Message: t,
            Details: r
        }
    }
}

function buildDefaultModelConfigOps()
{
    return {
        FixTemplateBpByModelId: async (e, t) => ModelConfigManager_1.modelConfigManager.FixTemplateBpByModelId(e, t),
        FixModelBpByPrefab: async (e, t) => ModelConfigManager_1.modelConfigManager.FixModelBpByPrefab(e, t)
    }
}

function buildDefaultTemplateOps()
{
    return {
        ListReferencingBpPaths: () =>
        {
            const r = [];
            return EntityTemplateManager_1.EntityTemplateManager.Instance.TemplatesMap.forEach((e, t) =>
            {
                e.BpPath && r.push(
                {
                    BpType: t,
                    BpPath: e.BpPath
                })
            }), r
        }
    }
}

function errorMessage(e)
{
    return e instanceof Error ? e.message : String(e)
}
let AiAppearanceBlueprintProvider = class AiAppearanceBlueprintProvider
{
    constructor(e, t, r)
    {
        this.b0E = e;
        this.bo = t;
        this.D0E = r?.ModelConfigOps ?? buildDefaultModelConfigOps();
        this.A0E = r?.TemplateOps ?? buildDefaultTemplateOps()
    }
    async Duplicate(e, t)
    {
        return Promise.resolve(this.U0E(e, t))
    }
    async UpdateByModel(e, t)
    {
        e = this.B0E(e);
        if (!e.Ok) return e;
        e = e.Result;
        if (!this.b0E.Exists(e)) return fail("TARGET_NOT_FOUND", "目标外观蓝图不存在: " + e);
        try
        {
            var r = await this.D0E.FixTemplateBpByModelId(t, e);
            return void 0 === r ? fail("FIX_FAILED", `按模型 ${t} 重建外观蓝图失败: ${e}（路径不能包含中文和特殊字符）`) : ok(
            {
                BpPath: e,
                ActorLabel: r,
                Rebuilt: !1
            })
        }
        catch (e)
        {
            return (0, Log_1.error)("AiAppearanceBlueprintProvider.UpdateByModel 异常: " + errorMessage(e)), fail("FIX_FAILED", `按模型 ${t} 重建外观蓝图异常: ` + errorMessage(e))
        }
    }
    async UpdateByPrefab(e, t)
    {
        e = this.B0E(e);
        if (!e.Ok) return e;
        var e = e.Result;
        r = (0, AssetPathUtil_1.normalizeAssetPath)(t.PrefabPath);
        if (!this.b0E.Exists(e)) return fail("TARGET_NOT_FOUND", "目标外观蓝图不存在: " + e);
        if (!this.b0E.Exists(r)) return fail("SOURCE_NOT_FOUND", "来源预制体不存在: " + r);
        try
        {
            return await this.D0E.FixModelBpByPrefab(e,
            {
                ...t,
                PrefabPath: r
            }), ok(
            {
                BpPath: e,
                Rebuilt: !1
            })
        }
        catch (e)
        {
            return (0, Log_1.error)("AiAppearanceBlueprintProvider.UpdateByPrefab 异常: " + errorMessage(e)), fail("FIX_FAILED", "按预制体重建外观蓝图异常: " + errorMessage(e))
        }
    }
    Delete(e, t)
    {
        var r, i;
        e = this.B0E(e);
        return e.Ok ? (r = e.Result; this.b0E.Exists(r) ? 0 < (i = this.ListReferencingTemplates(r)).length && !t ? fail("REFERENCED_BY_TEMPLATES", `外观蓝图被 ${i.length} 个实体模板引用，需 Force=true 强制删除`,
        {
            ReferencingTemplates: i
        }) : (t = this.b0E.Delete(r)).Ok ? ok(
        {
            BpPath: t.Result,
            Rebuilt: !1,
            ReferencingTemplates: i
        }) : t : fail("TARGET_NOT_FOUND", "目标外观蓝图不存在: " + r)) : e
    }
    ListReferencingTemplates(e)
    {
        var t = (0, AssetPathUtil_1.normalizeAssetPath)(e).toLowerCase();
        r = [];
        for (const i of this.A0E.ListReferencingBpPaths())(0, AssetPathUtil_1.normalizeAssetPath)(i.BpPath).toLowerCase() === t && r.push(i.BpType);
        return r
    }
    U0E(e, t)
    {
        t = this.B0E(t);
        return t.Ok ? (e = this.b0E.Duplicate(e ?? ModelConfigManager_1.APPEARANCE_BP_TEMPLATE_MESH, t.Result)).Ok ? ok(
        {
            BpPath: e.Result,
            Rebuilt: !0
        }) : e : t
    }
    B0E(e)
    {
        return this.bo.IsInPie() ?
        {
            Ok: !1,
            Error:
            {
                Code: "IN_PIE",
                Message: "当前处于 PIE 运行态，不能操作外观蓝图"
            }
        } : this.b0E.ResolveTargetPath(e, APPEARANCE_BP_ALLOWED_ROOT)
    }
};
AiAppearanceBlueprintProvider = __decorate([__param(0, IAiBlueprintAssetService_1.IAiBlueprintAssetService), __param(1, IAiEditorContextService_1.IAiEditorContextService)], AiAppearanceBlueprintProvider);
exports.AiAppearanceBlueprintProvider = AiAppearanceBlueprintProvider;
//# sourceMappingURL=AiAppearanceBlueprintProvider.js.map
