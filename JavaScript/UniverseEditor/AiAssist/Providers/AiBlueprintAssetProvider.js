"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiBlueprintAssetProvider = void 0;
const ue_1 = require("ue");
Log_1 = require("../../Common/Misc/Log");
AssetPathUtil_1 = require("../Tools/Shared/AssetPathUtil");

function fail(e, t)
{
    return {
        Ok: !1,
        Error:
        {
            Code: e,
            Message: t
        }
    }
}

function errorMessage(e)
{
    return e instanceof Error ? e.message : String(e)
}

function buildDefaultAssetOps()
{
    const r = ue_1.EditorAssetLibrary;
    return {
        DoesAssetExist: e => r.DoesAssetExist(e),
        DuplicateAsset: (e, t) => r.DuplicateAsset(e, t),
        SaveLoadedAsset: e => r.SaveLoadedAsset(e),
        DeleteAsset: e => r.DeleteAsset(e)
    }
}
class AiBlueprintAssetProvider
{
    constructor(e)
    {
        this.AQM = e?.AssetOps ?? buildDefaultAssetOps()
    }
    ResolveTargetPath(e, t)
    {
        e = (0, AssetPathUtil_1.validateTargetAssetPath)(e, t);
        return e.Ok ?
        {
            Ok: !0,
            Result: e.NormalizedPath
        } : "OUTSIDE_ROOT" === e.Reason ? fail("TARGET_OUTSIDE_ROOT", `目标资产必须位于 ${t} 之下，实际为 ` + e.Detail) : fail("INVALID_ASSET_PATH", "目标资产路径非法: " + e.Detail)
    }
    Exists(e)
    {
        return this.AQM.DoesAssetExist((0, AssetPathUtil_1.normalizeAssetPath)(e))
    }
    Duplicate(e, t)
    {
        e = (0, AssetPathUtil_1.normalizeAssetPath)(e);
        if (!this.AQM.DoesAssetExist(e)) return fail("SOURCE_NOT_FOUND", "来源资产不存在: " + e);
        if (this.AQM.DoesAssetExist(t)) return fail("TARGET_ALREADY_EXISTS", "目标资产已存在: " + t);
        try
        {
            var r = this.AQM.DuplicateAsset(e, t);
            return r ? this.AQM.SaveLoadedAsset(r) ?
            {
                Ok: !0,
                Result: t
            } : fail("SAVE_FAILED", "资产已复制但保存失败: " + t) : fail("DUPLICATE_FAILED", `复制资产失败: ${e} -> ` + t)
        }
        catch (e)
        {
            return (0, Log_1.error)("AiBlueprintAssetProvider.Duplicate 异常: " + errorMessage(e)), fail("DUPLICATE_FAILED", "复制资产异常: " + errorMessage(e))
        }
    }
    Delete(e)
    {
        if (!this.AQM.DoesAssetExist(e)) return fail("TARGET_NOT_FOUND", "目标资产不存在: " + e);
        try
        {
            return this.AQM.DeleteAsset(e) ?
            {
                Ok: !0,
                Result: e
            } : fail("DELETE_FAILED", "删除资产失败: " + e)
        }
        catch (e)
        {
            return (0, Log_1.error)("AiBlueprintAssetProvider.Delete 异常: " + errorMessage(e)), fail("DELETE_FAILED", "删除资产异常: " + errorMessage(e))
        }
    }
}
exports.AiBlueprintAssetProvider = AiBlueprintAssetProvider;
//# sourceMappingURL=AiBlueprintAssetProvider.js.map
