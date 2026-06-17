"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeDetailView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeListScrollItem_1 = require("../Item/MotorcycleTechTreeListScrollItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleTechTreeDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.eGe = void 0, this.Zmf = () =>
            new MotorcycleTechTreeListScrollItem_1.MotorcycleTechTreeListScrollItem, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIVerticalLayout]
        ]
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .AMo), this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.Zmf);
        var e = this.OpenParam,
            i = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e),
            t = (this.SetTextureByPath(i.Icon, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(2), i.Name), []);
        for (const o of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(e)) {
            var r = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(o.Id);
            r && 1 === r.Status && (r = {
                TechId: o.Id,
                Level: r.NodeLevel
            }, t.push(r))
        }
        t.sort((e, i) => {
            e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.TechId), i =
                ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(i.TechId);
            return e.DetailOrder - i.DetailOrder
        }), this.eGe.RefreshByData(t)
    }
}
exports.MotorcycleTechTreeDetailView = MotorcycleTechTreeDetailView;
//# sourceMappingURL=MotorcycleTechTreeDetailView.js.map
