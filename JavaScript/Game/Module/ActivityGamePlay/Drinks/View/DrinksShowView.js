"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksShowView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiCameraAnimationController_1 = require("../../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class DrinksShowView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.eGe = void 0, this.TZl = void 0, this.NeedRemove = !0, this
            .jYe = () => {
                UiLayer_1.UiLayer.SetShowMaskLayer("DrinksShowView", !0), ControllerHolder_1.ControllerHolder
                    .DrinksController.RequestMixDrinkSettle()
                    .then(e => {
                        if (this.NeedRemove = !e, e) {
                            var i = ModelManager_1.ModelManager.DrinksModel.GetRoleId(),
                                e = ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite(),
                                r = "",
                                t = ModelManager_1.ModelManager.DrinksModel.GetCurPreferenceLevel();
                            for (const o of e)
                                if (o.RoleId === i) {
                                    ModelManager_1.ModelManager.DrinksModel.FlowSpecialRotationByRoleId(i, !
                                        1);
                                    var r = o.AfterTalk,
                                        a = o.AfterTalkStateId[t],
                                        n = r.split(",");
                                    ControllerHolder_1.ControllerHolder.FlowController.StartFlow(n[0],
                                            Number(n[1]), a), ModelManager_1.ModelManager.DrinksModel
                                        .GetSceneController()
                                        .Destroy();
                                    break
                                }
                        } else UiLayer_1.UiLayer.SetShowMaskLayer("DrinksShowView", !1)
                    })
            }, this.djo = () => {
                if (this.TZl.IsGamePlay) {
                    var e = ModelManager_1.ModelManager.DrinksModel.GetCurPreferenceLevel(),
                        i = ModelManager_1.ModelManager.DrinksModel.GetRoleId();
                    const r = ModelManager_1.ModelManager.DrinksModel.GetSceneController();
                    r.UpdateCupMontageLocation(i, e)
                }
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange, this.djo), UiLayer_1
                    .UiLayer.SetShowMaskLayer("DrinksShowView", !1);
                const r = ModelManager_1.ModelManager.DrinksModel.GetSceneController();
                r.OnEndingPlotBegin(), this.CloseMe()
            }, this.vXf = () => new DrinksShowTasteItem, this.lyt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.jYe]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotViewChange, this.djo), this.NeedRemove = !0
    }
    OnRemoveEventListener() {
        this.NeedRemove && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange, this.djo)
    }
    OnStart() {
        this.TZl = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(9)), this.lqe
            .SetCloseBtnActive(!this.TZl.IsGamePlay), this.lqe.SetCloseCallBack(this.lyt), this.GetItem(11)
            ?.SetUIActive(this.TZl.IsGamePlay), this.eGe = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(6), this.vXf), this.Refresh()
    }
    OnBeforeShow() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor()
    }
    OnBeforeHide() {
        this.TZl.IsGamePlay ? TimerSystem_1.TimerSystem.Delay(() => {
            UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor()
        }, 1e3) : UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor()
    }
    OnBeforeDestroy() {
        this.TZl.IsGamePlay || ModelManager_1.ModelManager.DrinksModel.GetSceneController()
            .ApplyCurrentCupState()
    }
    PushCameraHandle(e, i, r) {
        UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(e, i, r)
    }
    PopCameraHandle(e, i, r, t) {
        UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(e, i, r, !0)
    }
    Refresh() {
        if (this.TZl.IsGamePlay) {
            var i, r = ModelManager_1.ModelManager.DrinksModel.GetCurrentFlavorValueOnStart(),
                t = [];
            for (let e = 0; e < r.length; e++) 0 !== r[e] && (i = {
                Type: e,
                Value: r[e]
            }, t.push(i));
            this.eGe.RefreshByData(t);
            var [e] = ModelManager_1.ModelManager.DrinksModel.GetRoleState(), a = ModelManager_1.ModelManager
                .DrinksModel.GetLikenessMax(), a = (this.GetItem(0)
                    ?.SetUIActive(a <= e), ModelManager_1.ModelManager.DrinksModel.GetRoleId()), e =
                ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(a), a = ConfigManager_1.ConfigManager
                .RoleConfig.GetRoleName(e.Name);
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "DRINKS_DrinkStepFirst_ButtonText_04", a),
                this.GetButton(8)
                ?.RootUIComp.SetUIActive(!0)
        } else {
            this.GetItem(0)
                ?.SetUIActive(!1), this.GetButton(8)
                ?.RootUIComp.SetUIActive(!1);
            e = ModelManager_1.ModelManager.DrinksModel.GetSceneController();
            e.CacheCurrentCupState(), e.UpdateCupActor(this.TZl.Data, this.TZl.RoleId)
        }
        a = ModelManager_1.ModelManager.DrinksModel.GetMixConfig(this.TZl.Data.DrinkBase);
        a && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), a.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(
            this.GetText(5), a.Desc))
    }
}
exports.DrinksShowView = DrinksShowView;
class DrinksShowTasteItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e, i, r) {
        var t = ConfigManager_1.ConfigManager.DrinksConfig.GetFlavorType(e.Type);
        this.SetTextureByPath(t.Icon, this.GetTexture(0)), this.GetText(1)
            ?.SetText(String(e.Value))
    }
}
//# sourceMappingURL=DrinksShowView.js.map
