"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaCustomizationContext = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    QtaLog_1 = require("../QtaLog"),
    QtaCustomizationLimitedHoldLogic_1 = require("./Customization/QtaCustomizationLimitedHoldLogic"),
    QtaCustomizationNull_1 = require("./Customization/QtaCustomizationNull"),
    QtaContextBase_1 = require("./QtaContextBase");
class QtaCustomizationContext extends QtaContextBase_1.QtaContextBase {
    constructor() {
        super(), this.MOC = void 0, this.kOC = void 0, this.tZ = !1, this.Type = 0
    }
    get IsInited() {
        return this.tZ
    }
    get QtaCustomizationLogic() {
        if (this.kOC) return this.kOC
    }
    OnSetConfig(t) {
        this.MOC = t
    }
    OnResourceReady() {
        var t, e, o = this.MOC;
        o ? 0 !== o.BaseConfig.QtaType ? (QtaLog_1.QtaLog.Error(this, "Qta定制型：传入的类型不正确"), ControllerHolder_1
            .ControllerHolder.QtaController.StopCurrentQta()) : (t = o.BaseConfig.CustomizationConfig
            .DaConfig) ? (e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t.ToAssetPathName(), UE
            .BP_QtaCustomizationBase_C)) ? (e.IsA(UE.BP_QtaCustomization_LimitedHold_C.StaticClass()) ? this
            .kOC = new QtaCustomizationLimitedHoldLogic_1.QtaCustomizationLimitedHoldLogic : e.IsA(UE
                .BP_QtaCustomizationBase_C.StaticClass()) && (this.kOC = new QtaCustomizationNull_1
                .QtaCustomizationNull), this.kOC ? (this.kOC.OnSetConfig(this, o, e), this.kOC.OnQtaStart(),
                this.tZ = !0, QtaLog_1.QtaLog.Info(this, "Qta定制型：成功初始化")) : (QtaLog_1.QtaLog.Error(this,
                "Qta定制型：未正确初始化"), ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta())) : (
            QtaLog_1.QtaLog.Error(this, "Qta定制型：DA未加载或类型不正确", ["", t.ToAssetPathName()]), ControllerHolder_1
            .ControllerHolder.QtaController.StopCurrentQta()) : (QtaLog_1.QtaLog.Error(this,
            "Qta定制型：缺少DA配置"), ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta()) : (
            QtaLog_1.QtaLog.Error(this, "Qta定制型：缺少配置"), ControllerHolder_1.ControllerHolder.QtaController
            .StopCurrentQta())
    }
    OnGetActions() {
        return this.kOC?.OnGetActions() ?? void 0
    }
    OnQtaResponse(t) {
        this.kOC?.OnQtaResponse(t)
    }
    OnUpdateTime(t) {
        this.kOC?.OnUpdateTime(t)
    }
    GetProgress() {
        return this.kOC?.GetProgress() ?? 0
    }
    CheckQtaCanEnd() {
        return this.kOC?.CheckQtaCanEnd() ?? !1
    }
    OnPreEndQta() {
        this.kOC?.OnPreEndQta()
    }
    OnQtaResult(t) {
        this.kOC?.OnQtaEnd(1 === t)
    }
}
exports.QtaCustomizationContext = QtaCustomizationContext;
//# sourceMappingURL=QtaCustomizationContext.js.map
