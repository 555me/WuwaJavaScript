"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleSelectView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    KurotatoDefine_1 = require("../../KurotatoDefine"),
    KurotatoRoleSelectPanel_1 = require("./KurotatoRoleSelectPanel");
class KurotatoRoleSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Brf = void 0, this.AMo = () => {
            this.CloseMe()
        }, this.dpt = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(KurotatoDefine_1
                .KUROTATO_ROLE_SELECT_HELPID)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetTitleTextActive(!1),
            this.lqe.SetTitleIconVisible(!1), this.lqe.SetHelpCallBack(this.dpt), this.lqe.SetCloseCallBack(this
                .AMo), this.Brf = new KurotatoRoleSelectPanel_1.KurotatoRoleSelectPanel, this.Brf.OpenParam =
            this.OpenParam, this.Brf.OnCloseView = this.AMo, await this.Brf.CreateThenShowByResourceIdAsync(
                "UiItem_SurvivorSelectRole", this.GetItem(1))
    }
}
exports.KurotatoRoleSelectView = KurotatoRoleSelectView;
//# sourceMappingURL=KurotatoRoleSelectView.js.map
