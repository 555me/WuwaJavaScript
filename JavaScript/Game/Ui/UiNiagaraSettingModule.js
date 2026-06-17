"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNiagaraSettingModule = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../Core/Common/CustomPromise"),
    Log_1 = require("../../Core/Common/Log"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../GlobalData"),
    UiResourceLoadModule_1 = require("./UiResourceLoadModule");
class UiNiagaraSettingModule extends UiResourceLoadModule_1.UiResourceLoadModule {
    SetNiagaraByPath(e, o, i = void 0, a = "js_undefined") {
        GlobalData_1.GlobalData.World && o && o.IsValid() && (this.CancelResource(o), e = ResourceSystem_1
            .ResourceSystem.LoadAsync(e, UE.NiagaraSystem, (e, a) => {
                this.DeleteResourceHandle(o), o.IsValid() && (e && e.IsValid() ? (o.SetNiagaraSystem(e),
                    i?.(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 37,
                    `设置NiagaraSystem失败，Niagara资源加载失败，资源路径：${a}}`), i?.(!1)))
            }, 100, a), this.SetResourceId(o, e))
    }
    async SetNiagaraByPathAsync(e, o, a = "js_undefined") {
        if (GlobalData_1.GlobalData.World && o && o.IsValid()) {
            this.CancelResource(o);
            const i = new CustomPromise_1.CustomPromise;
            e = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.NiagaraSystem, (e, a) => {
                i.SetResult(), this.DeleteResourceHandle(o), o.IsValid() && (e && e.IsValid() ? o
                    .SetNiagaraSystem(e) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "UiImageSetting", 37, `设置NiagaraSystem失败，Niagara资源加载失败，资源路径：${a}}`))
            }, 100, a);
            this.SetResourceId(o, e), await i.Promise
        }
    }
}
exports.UiNiagaraSettingModule = UiNiagaraSettingModule;
//# sourceMappingURL=UiNiagaraSettingModule.js.map
