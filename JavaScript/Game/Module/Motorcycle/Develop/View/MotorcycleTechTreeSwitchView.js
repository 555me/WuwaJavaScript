"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeSwitchView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeSwitchItem_1 = require("../Item/MotorcycleTechTreeSwitchItem"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
class MotorcycleTechTreeSwitchView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.PDd = void 0, this.Zwg = void 0, this.ebl = void 0, this
            .ePg = 0, this.tPg = 0, this.sGe = () => {
                var e = new MotorcycleTechTreeSwitchItem_1.MotorcycleTechTreeSwitchItem;
                return e.OnClickToggleBack = this.jbe, e
            }, this.jbe = (e, t) => {
                this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.ePg = e;
                t = this.ePg !== this.tPg;
                this.PDd.SetEnableClick(t)
            }, this.xpt = () => {
                this.CloseMe()
            }, this.mff = () => {
                var e;
                this.VAg ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "MotorBike_TechTree_ChangeFail_Time") : this.NAg || (e = ModelManager_1.ModelManager
                    .MotorcycleDevelopModel.GetCurTreeType(), this.ePg === e ? this.CloseMe() :
                    ControllerHolder_1.ControllerHolder.MotorcycleDevelopController
                    .RequestMotorTechTreeSwitch(this.ePg, () => {
                        var e = CommonParamById_1.configCommonParamById.GetIntConfig(
                                "SwitchMotorTechTreeCD"),
                            e = (e && ModelManager_1.ModelManager.MotorcycleDevelopModel
                                .StartSwitchTechTreeLockTimer(e), ConfigManager_1.ConfigManager
                                .MotorConfig.GetMotorTechTreeConfig(this.ePg)),
                            e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name);
                        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "MotorBike_TechTree_ChangeSuccess", e), this.CloseMe()
                    }))
            }
    }
    get VAg() {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.IsSwitchTechTreeTimeLocked()
    }
    get NAg() {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.IsSwitchTechTreePlayerLocked()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ]
    }
    async OnBeforeStartAsync() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("MotorTechTreeSwitchIcon"),
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(
                    this.xpt), this.lqe.SetHelpBtnActive(!1), e && this.lqe.SetTitleIcon(e), this.PDd =
                new ButtonItem_1.ButtonItem, await this.PDd.CreateThenShowByActorAsync(this.GetButton(3)
                    .GetOwner()), this.PDd.SetFunction(this.mff), this.Zwg = new GenericLayout_1.GenericLayout(
                    this.GetHorizontalLayout(1), this.sGe), ModelManager_1.ModelManager.MotorcycleDevelopModel
                .GetCurTreeType()),
            t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList();
        this.tPg = e, await this.Zwg.RefreshByDataAsync(t), this.Zwg.SelectGridProxy(t.indexOf(e))
    }
    OnBeforeShow() {
        this.GetHorizontalLayout(1)
            .GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass())
            ?.Play()
    }
    OnBeforeDestroy() {
        this.lqe.Destroy()
    }
}
exports.MotorcycleTechTreeSwitchView = MotorcycleTechTreeSwitchView;
//# sourceMappingURL=MotorcycleTechTreeSwitchView.js.map
