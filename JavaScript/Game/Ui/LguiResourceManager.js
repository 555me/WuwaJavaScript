"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LguiResourceManager = exports.ELguiLoadResultType = void 0;
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../GlobalData"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    LguiUtil_1 = require("../Module/Util/LguiUtil");
var ELguiLoadResultType;
! function (e) {
    e[e.Success = 0] = "Success", e[e.Fail = 1] = "Fail"
}(ELguiLoadResultType = exports.ELguiLoadResultType || (exports.ELguiLoadResultType = {}));
class LguiResourceManager {
    static LoadPrefabByResourceId(e, a, r, u = "js_undefined") {
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        return LguiResourceManager.LoadPrefab(e, a, r, u)
    }
    static LoadPrefab(e, r, u, a = "js_undefined") {
        const o = LguiUtil_1.LguiUtil.GetRootActorMemoryTag(r, a);
        let i = !1,
            g = LguiResourceManager.InvalidId;
        return g = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PrefabAsset, (e, a) => {
            i = !0, g !== LguiResourceManager.InvalidId && LguiResourceManager.kdr.delete(g), e ?
                GlobalData_1.GlobalData.World ? (e = UE.LGUIBPLibrary.LoadPrefabWithAsset(GlobalData_1
                    .GlobalData.World, e, r), LguiUtil_1.LguiUtil.SetRootActorMemoryTag(e, o), u && u?.(
                    e, a, ELguiLoadResultType.Success)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LguiUtil", 10, "资源加载失败,Game.World为空", ["path", a]), u?.(void 0, a,
                    ELguiLoadResultType.Fail)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LguiUtil", 10,
                    "资源加载失败,资源不存在", ["path", a]), u?.(void 0, a, ELguiLoadResultType.Fail))
        }, 100, o), i || g === LguiResourceManager.InvalidId || LguiResourceManager.kdr.set(g, e), g
    }
    static CancelLoadPrefab(e) {
        LguiResourceManager.InvalidId !== e && LguiResourceManager.kdr.get(e) && (LguiResourceManager.kdr.delete(e),
            ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e))
    }
}(exports.LguiResourceManager = LguiResourceManager)
.kdr = new Map, LguiResourceManager.InvalidId = -1;
//# sourceMappingURL=LguiResourceManager.js.map
