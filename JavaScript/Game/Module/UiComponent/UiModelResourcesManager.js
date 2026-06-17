"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiModelResourcesManager = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    ModelUtil_1 = require("../../../Core/Utils/ModelUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    EffectUtil_1 = require("../../Utils/EffectUtil");
class UiModelResourcesManager {
    static get cxo() {
        return UiModelResourcesManager.mxo++
    }
    static LoadUiModelResources(r, a) {
        if (!r || 0 === r.length) return Log_1.Log.CheckError() && Log_1.Log.Error("UiModelResourcesManager", 10,
            "加载资源内容为空,检查一下传进来的数据"), a?.(1), 0;
        const s = [],
            M = [],
            i = UiModelResourcesManager.cxo,
            t = new Map;
        LoadModeManager_1.LoadModeManager.SetLoadModeByReason("Loading", "LoadUiModelResources"),
            UiModelResourcesManager.dxo.set(i, []);
        for (const o of r) {
            var e = ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.Object, (e, o) => {
                e && (s.push(o), t.set(o, e)), M.push(o), M.length === r.length && (UiModelResourcesManager
                        .dxo.delete(i), s.length !== M.length ? a?.(3) : a?.(2, t), LoadModeManager_1
                        .LoadModeManager.IsReasonTargetNotDefault("LoadUiModelResources")) &&
                    LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("LoadUiModelResources")
            }, 100, "Ui.UiSceneModel");
            UiModelResourcesManager.dxo.has(i) && UiModelResourcesManager.dxo.get(i)
                .push(e)
        }
        return i
    }
    static LoadUiRoleAllResourceByRoleConfigId(e, o) {
        var r = [];
        return r.push(...UiModelResourcesManager.GetRoleResourcesPath(e)), r.push(EffectUtil_1.EffectUtil
            .GetEffectPath("ChangeRoleMaterialController")), UiModelResourcesManager.LoadUiModelResources(r, o)
    }
    static CancelUiModelResourceLoad(e) {
        if (e !== UiModelResourcesManager.InvalidValue) {
            var o = UiModelResourcesManager.dxo.get(e);
            if (o) {
                for (const e of o) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e);
                LoadModeManager_1.LoadModeManager.IsReasonTargetNotDefault("LoadUiModelResources") &&
                    LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("LoadUiModelResources")
            }
        }
    }
    static GetRoleResourcesPath(e) {
        var o = [],
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e),
            r = ModelUtil_1.ModelUtil.GetModelConfig(e.UiMeshId),
            a = (o.push(r.网格体.ToAssetPathName()), o.push(e.UiScenePerformanceABP), r.子网格体);
        if (a)
            for (let e = 0; e < a.Num(); e++) o.push(a.Get(e)
                .ToAssetPathName());
        return o
    }
    static GetWeaponResourcesPath(e) {
        var o = [];
        for (const s of ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(e)
                .Models) {
            var r = ModelUtil_1.ModelUtil.GetModelConfig(s),
                a = r.网格体.ToAssetPathName(),
                a = (a && o.push(a), r.动画蓝图.ToAssetPathName());
            a && o.push(a)
        }
        return o
    }
    static GetHuluResourcesPath(e) {
        var o = [],
            e = ModelUtil_1.ModelUtil.GetModelConfig(e),
            r = e.网格体.ToAssetPathName(),
            r = (r && o.push(r), e.动画蓝图.ToAssetPathName());
        return r && o.push(r), o
    }
}(exports.UiModelResourcesManager = UiModelResourcesManager)
.dxo = new Map, UiModelResourcesManager.mxo = 0, UiModelResourcesManager.InvalidValue = 0;
//# sourceMappingURL=UiModelResourcesManager.js.map
