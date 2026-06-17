"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiPrefabLoadModule = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../Core/Common/CustomPromise"),
    Log_1 = require("../../Core/Common/Log"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../GlobalData"),
    LguiUtil_1 = require("../Module/Util/LguiUtil");
class UiPrefabLoadModule {
    constructor() {
        this.ogr = new Map
    }
    async LoadPrefabAsync(e, r, o = "js_undefined") {
        if (GlobalData_1.GlobalData.World) {
            const s = LguiUtil_1.LguiUtil.GetRootActorMemoryTag(r, o),
                a = new CustomPromise_1.CustomPromise;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiPrefabLoad", 10, "资源加载开始", ["路径", e]);
            o = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PrefabAsset, (e, o) => {
                e = UE.LGUIBPLibrary.LoadPrefabWithAsset(GlobalData_1.GlobalData.World, e, r);
                LguiUtil_1.LguiUtil.SetRootActorMemoryTag(e, s), a.SetResult(e), r && !r.IsValid() && Log_1
                    .Log.CheckError() && Log_1.Log.Error("UiPrefabLoad", 10, "资源加载完成，父节点之前存在但现在已无效", ["路径",
                        o
                    ]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiPrefabLoad", 10, "资源加载完成", ["路径", o])
            }, 102, s), e = (o !== ResourceSystem_1.ResourceSystem.InvalidId && this.ogr.set(o, e), await a
                .Promise);
            return this.ogr.delete(o), e
        }
    }
    Clear() {
        for (var [e, o] of this.ogr) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("UiPrefabLoad", 10, "资源加载取消", ["路径", o]);
        this.ogr.clear()
    }
}
exports.UiPrefabLoadModule = UiPrefabLoadModule;
//# sourceMappingURL=UiPrefabLoadModule.js.map
