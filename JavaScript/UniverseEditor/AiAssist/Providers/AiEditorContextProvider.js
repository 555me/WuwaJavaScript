"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiEditorContextProvider = void 0;
const ue_1 = require("ue");
Level_1 = require("../../Common/Operation/Level");
Util_1 = require("../../Common/Unreal/Util");
EditorLevelDataManager_1 = require("../../Editor/Common/EditorLevelDataManager");
EntityListCache_1 = require("../../Editor/Common/EntityListCache");
Level_2 = require("../../Editor/Common/Level");
LevelEditorUtil_1 = require("../../Editor/Common/LevelEditorUtil");
EntityOutlinerManager_1 = require("../../Editor/Common/TransientEntity/EntityOutlinerManager");
TransientEntityHandlerManager_1 = require("../../Editor/Common/TransientEntity/TransientEntityHandlerManager");
TransientEntityLoader_1 = require("../../Editor/Common/TransientEntity/TransientEntityLoader");
LevelDataManager_1 = require("../../EditorCommon/LevelDataManager");
EditorMcpConnectionState_1 = require("../../EditorCommon/Mcp/EditorMcpConnectionState");
class AiEditorContextProvider
{
    constructor(e)
    {
        this.WpS = e?.GetCurrentLevelId ?? (() => LevelEditorUtil_1.LevelEditorUtil.GetCurrentLevelId());
        this.KpS = e?.GetCurrentWorldName ?? (() => LevelEditorUtil_1.LevelEditorUtil.GetCurrentWorldName());
        this.QpS = e?.GetCameraHitPosition ?? (() => LevelEditorUtil_1.LevelEditorUtil.GetCameraHitPosInfoOrNull());
        this.XpS = e?.ListEntityFolders ?? (e => this.YpS(e));
        this.pCE = e?.IsMcpClientConnected ?? (() => EditorMcpConnectionState_1.EditorMcpConnectionState.Instance.HasConnectedClient)
    }
    GetCurrentLevelId()
    {
        return this.WpS()
    }
    GetCurrentWorldName()
    {
        return this.KpS()
    }
    IsLevelLoaded(e)
    {
        return this.GetCurrentLevelId() === e
    }
    ListEntityFolders(e)
    {
        return this.XpS(e)
    }
    YpS(e)
    {
        e = LevelDataManager_1.LevelDataManagerHub.Instance.GetLevelDataManagerById(e);
        return e ? EntityOutlinerManager_1.EntityOutlinerManager.Instance.ListFolderPaths(e) : []
    }
    GetCameraHitPosition()
    {
        return this.QpS()
    }
    IsInPie()
    {
        return ue_1.EditorOperations.IsInPie()
    }
    IsMcpClientConnected()
    {
        return this.pCE()
    }
    OpenLevel(r)
    {
        var t = (0, Level_1.levelIdToName)(r);
        if (void 0 === t) return {
            AlreadyOpen: !1,
            Switching: !1,
            ErrorCode: "LEVEL_NOT_FOUND",
            ErrorMessage: `LevelId ${r} 未注册，找不到对应关卡`
        };
        if (ue_1.EditorOperations.IsInPie()) return {
            LevelName: t,
            AlreadyOpen: !1,
            Switching: !1,
            ErrorCode: "IN_PIE",
            ErrorMessage: "当前处于 PIE 运行态，不能切换关卡"
        };
        if (LevelEditorUtil_1.LevelEditorUtil.IsLevelLoaded(r)) return {
            LevelName: t,
            AlreadyOpen: !0,
            Switching: !1
        };
        try
        {
            var e = (0, Level_1.getLevelAssetPath)(r);
            ue_1.EditorOperations.LoadMapDelay(e)
        }
        catch (e)
        {
            return {
                LevelName: t,
                AlreadyOpen: !1,
                Switching: !1,
                ErrorCode: "LEVEL_PATH_NOT_FOUND",
                ErrorMessage: e instanceof Error ? e.message : `无法解析 LevelId ${r} 的地图路径`
            }
        }
        return {
            LevelName: t,
            AlreadyOpen: !1,
            Switching: !0
        }
    }
    FocusEntity(e, r, t)
    {
        if (ue_1.EditorOperations.IsInPie()) return Level_2.LevelOp.SelectEntityById(e, r),
        {
            Loaded: !0,
            Focused: r
        };
        if (void 0 !== t && Number.isFinite(t))
        {
            var i = LevelEditorUtil_1.LevelEditorUtil.GetCurrentLevelId();
            if (void 0 !== i && t !== i) return {
                Loaded: !1,
                Focused: !1,
                ErrorCode: "LEVEL_NOT_OPEN",
                ErrorMessage: `实体属于关卡 ${t}，当前打开的是 ${i}；请先 open_level 切换过去再聚焦`
            }
        }
        t = EntityListCache_1.EntityListCache.Instance.GetEntityById(e);
        if (t && (0, Util_1.isValidActor)(t)) return Level_2.LevelOp.SelectActorInEditor(t, r),
        {
            Loaded: !0,
            Focused: r
        };
        i = EditorLevelDataManager_1.EditorLevelDataManager.Instance.GetEntityDataById(e);
        if (!i) return {
            Loaded: !1,
            Focused: !1,
            ErrorCode: "ENTITY_NOT_FOUND",
            ErrorMessage: `当前关卡找不到实体 ${e} 的数据；确认 Id 正确、且实体属于当前打开的关卡`
        };
        let n = void 0;
        if (i.EdTransientData)
        {
            var t = (0, TransientEntityHandlerManager_1.getTransientEntityHandler)();
            o = t?.IsLoadingEntity() ?? !1;
            t?.SetIsLoadingEntity(!0);
            try
            {
                n = (0, TransientEntityLoader_1.loadTransientEntity)(i, LevelDataManager_1.LevelDataManager.Current)
            }
            finally
            {
                t?.SetIsLoadingEntity(o)
            }
        }
        else if (Level_2.LevelOp.SelectEntityById(e, r), (n = EntityListCache_1.EntityListCache.Instance.GetEntityById(e)) && (0, Util_1.isValidActor)(n)) return {
            Loaded: !0,
            Focused: r
        };
        return n && (0, Util_1.isValidActor)(n) ? (Level_2.LevelOp.SelectActorInEditor(n, r),
        {
            Loaded: !0,
            Focused: r
        }) :
        {
            Loaded: !1,
            Focused: !1,
            Hint: "已尝试从数据 spawn 实体 Actor 但未成功（可能模板缺失或实体数据异常）。可用 open_level 切走再切回当前关卡整图重载，或检查实体模板是否有效。"
        }
    }
}
exports.AiEditorContextProvider = AiEditorContextProvider;
//# sourceMappingURL=AiEditorContextProvider.js.map
