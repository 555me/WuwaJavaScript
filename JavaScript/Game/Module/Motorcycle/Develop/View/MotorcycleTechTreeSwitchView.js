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
        super(...arguments), this.lqe = void 0, this.PDd = void 0, this.Ywg = void 0, this.ebl = void 0, this.zwg = 0, this.Jwg = 0, this.sGe = () => {
            var e = new MotorcycleTechTreeSwitchItem_1.MotorcycleTechTreeSwitchItem;
            return e.OnClickToggleBack = this.jbe, e
        }, this.jbe = (e, t) => {
            this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.zwg = e;
            t = this.zwg !== this.Jwg;
            this.PDd.SetEnableClick(t)
        }, this.xpt = () => {
            this.CloseMe()
        }, this.zmf = () => {
            var e;
            this.kAg ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorBike_TechTree_ChangeFail_Time") : this.BAg || (e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType(), this.zwg === e ? this.CloseMe() : ControllerHolder_1.ControllerHolder.MotorcycleDevelopController.RequestMotorTechTreeSwitch(this.zwg, () => {
                var e = CommonParamById_1.configCommonParamById.GetIntConfig("SwitchMotorTechTreeCD"),
                    e = (e && ModelManager_1.ModelManager.MotorcycleDevelopModel.StartSwitchTechTreeLockTimer(e), ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(this.zwg)),
                    e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name);
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorBike_TechTree_ChangeSuccess", e), this.CloseMe()
            }))
        }
    }
    get kAg() {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.IsSwitchTechTreeTimeLocked()
    }
    get BAg() {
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
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.xpt), this.lqe.SetHelpBtnActive(!1), e && this.lqe.SetTitleIcon(e), this.PDd = new ButtonItem_1.ButtonItem, await this.PDd.CreateThenShowByActorAsync(this.GetButton(3).GetOwner()), this.PDd.SetFunction(this.zmf), this.Ywg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.sGe), ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType()),
            t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList();
        this.Jwg = e, await this.Ywg.RefreshByDataAsync(t), this.Ywg.SelectGridProxy(t.indexOf(e))
    }
    OnBeforeShow() {
        this.GetHorizontalLayout(1).GetOwner().GetComponentByClass(UE.UIInturnAnimController.StaticClass())?.Play()
    }
    OnBeforeDestroy() {
        this.lqe.Destroy()
    }
}
exports.MotorcycleTechTreeSwitchView = MotorcycleTechTreeSwitchView;
//# sourceMappingURL=MotorcycleTechTreeSwitchView.js.map