"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographQuickController = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    PhotographQuickModel_1 = require("./PhotographQuickModel");
class PhotographQuickController extends ControllerBase_1.ControllerBase {
    static get Model() {
        return this.DYp
    }
    static Init() {
        var e = super.Init();
        return this.OnAddEvents(), e
    }
    static OnLeaveLevel() {
        return this.Reset(), !0
    }
    static Clear() {
        return this.OnRemoveEvents(), super.Clear()
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead, this.Jze), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CheckClientEvent, this.tfC), InputDistributeController_1
            .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp, this.q8i),
            InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                .UiTurn, this.G8i)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead, this.Jze), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CheckClientEvent, this.tfC), InputDistributeController_1
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp, this.q8i),
            InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                .UiTurn, this.G8i)
    }
    static OnTick(e) {
        this.Model.GetHandler() && this.Model.GetHandler()
            .ApplyCameraDelta()
    }
    static Close(e = 0) {
        this.Model.ClearHandler()
    }
    static Reset() {
        this.Model.ClearHandler()
    }
    static SetFov(e) {
        this.Model.GetHandler()
            ?.SetFov(e)
    }
    static InitHandlerForCaptureCollect() {
        this.Model.InitHandlerForCaptureCollect()
    }
}
exports.PhotographQuickController = PhotographQuickController, (_a = PhotographQuickController)
    .DYp = new PhotographQuickModel_1.PhotographQuickModel, PhotographQuickController.q8i = (e, t) => {
        var i;
        0 !== t && (i = _a.Model.GetHandler()) && Info_1.Info.IsInGamepad() && !UiManager_1.UiManager.IsViewShow(
            "PhotoSaveView") && i.AddPitchInput(-t)
    }, PhotographQuickController.G8i = (e, t) => {
        var i;
        0 !== t && (i = _a.Model.GetHandler()) && Info_1.Info.IsInGamepad() && !UiManager_1.UiManager.IsViewShow(
            "PhotoSaveView") && i.AddYawInput(t)
    }, PhotographQuickController.xie = (e, t) => {
        _a.Close()
    }, PhotographQuickController.Jze = e => {
        _a.Close()
    }, PhotographQuickController.tfC = e => {
        e = e.TagId;
        763971443 === e ? UiManager_1.UiManager.IsViewShow("CaptureCollectView") || UiManager_1.UiManager.OpenView(
                "CaptureCollectView") : -964456572 === e && UiManager_1.UiManager.IsViewShow("CaptureCollectView") &&
            UiManager_1.UiManager.CloseView("CaptureCollectView")
    };
//# sourceMappingURL=PhotographQuickController.js.map
