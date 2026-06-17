"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HomeBtnController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    UiManager_1 = require("../../../Ui/UiManager"),
    BlackScreenController_1 = require("../../BlackScreen/BlackScreenController");
class HomeBtnController extends ControllerBase_1.ControllerBase {
        static AddExtraAsyncCallback(e, r) {
            this.urm.set(e, r)
        }
        static AddExtraCallback(e, r) {
            this.urm.set(e, r)
        }
        static RemoveExtraCallback(e) {
            this.urm.delete(e)
        }
        static OnClear() {
            return this.urm.clear(), !0
        }
        static ExecuteBtnClick() {
            ModelManager_1.ModelManager.HomeBtnModel.EnableHomeBtnLogic ? this.Gto() : this.crm()
        }
        static async Gto() {
            const e = 0 < this.urm.size ? new Map(this.urm) : void 0;
            await BlackScreenController_1.BlackScreenController.AddBlackScreenAsync("Start", "HomeBtnController"),
                UiManager_1.UiManager.ResetToBattleView(() => {
                    this.drm(e)
                })
        }
        static async drm(e) {
            if (e)
                for (var [r, a] of e) {
                    a = a();
                    a instanceof Promise && await a, Log_1.Log.CheckInfo() && Log_1.Log.Info("HomeBtn", 87,
                        "执行页面直接返回主界面的额外逻辑", ["viewName", r])
                }
            BlackScreenController_1.BlackScreenController.RemoveBlackScreen("Close", "HomeBtnController")
        }
        static crm() {
            ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("HomeBtnTips_Unavailable")
        }
        static CreateHomeBtnFromUiItem(e, r, a, t) {
            var o, n;
            ModelManager_1.ModelManager.HomeBtnModel.GetShowHomeBtn(r) ? (o = e.GetOwner()
                ?.GetComponentByClass(UE.TsUiHomeHelper_C.StaticClass())) ? (n = this.NFf(r), o.CreateHomeBtn(n,
                t)) : Log_1.Log.CheckError() && Log_1.Log.Error("HomeBtn", 87, "父节点没有TsUiHomeHelper", [
                "displayName", e.GetDisplayName()
            ]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("HomeBtn", 87, "传入的viewName不支持配置Home键或Home键功能被关闭", [
                "viewName", r
            ], ["tag", a])
        }
        static CreateHomeBtnFromView(e) {
            var r, a;
            e.Info && (r = e.Info.Name, ModelManager_1.ModelManager.HomeBtnModel.GetShowHomeBtn(r)) && (e.Info
                    ?.Type === UiLayerType_1.ELayerType.Normal || e.Info?.Type === UiLayerType_1.ELayerType.Pop) &&
                ModelManager_1.ModelManager.HomeBtnModel.GetNeedFindComponent(r) && (e = e.GetRootActor(), (e = UE
                        .LGUIBPLibrary.GetComponentInChildren(e, UE.TsUiHomeHelper_C.StaticClass(), !1)) ? (a = this
                        .NFf(r), e.CreateHomeBtn(a)) : ModelManager_1.ModelManager.HomeBtnModel
                    .AddViewNameToNoFindComponent(r))
        }
        static NFf(e) {
            return ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(e)
                ?.HomeBtnStyle ?? 1
        }
    }(exports.HomeBtnController = HomeBtnController)
    .urm = new Map;
//# sourceMappingURL=HomeBtnController.js.map
