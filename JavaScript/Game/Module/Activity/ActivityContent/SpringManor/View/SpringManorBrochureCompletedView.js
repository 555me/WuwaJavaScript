"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorBrochureCompletedView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    BlackScreenController_1 = require("../../../../BlackScreen/BlackScreenController");
class SpringManorBrochureCompletedView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Mne = 0, this.MNg = 0, this.Yyg = () => {
            var e;
            this.MNg <= 0 || (e = ConfigManager_1.ConfigManager.SpringManorConfig
                ?.GetSpringManorBookItemById(this.MNg)) && 0 < e.TeleportEntityId && this.w4g(this.MNg)
        }, this.WAg = () => {
            UiManager_1.UiManager.OpenView("Spring26BrochureView"), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [1, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.WAg],
            [5, this.Yyg]
        ]
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        this.Mne = e.ConfigId, this.Qyg()
    }
    Qyg() {
        var e, i = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(this.Mne);
        i && (this.GetText(1)
            ?.ShowTextNew(i.DescriptionTitle), this.GetText(3)
            ?.ShowTextNew(i.DescriptionText), this.MNg = 0, (e = ModelManager_1.ModelManager
                .SpringManorModel?.ActivityData) && (this.MNg = e.GetNextLockBookItemId(this.Mne)), this
            .GetButton(5)
            ?.RootUIComp?.SetUIActive(0 < this.MNg), this.SetTextureByPath(i.ScreenIconDonePath, this
                .GetTexture(2)), this.lqe?.SetTitle(i.DescriptionTitle))
    }
    async w4g(e) {
        await BlackScreenController_1.BlackScreenController.AddBlackScreenAsync("None",
                "SpringManorBrochureCompletedView"), await ModelManager_1.ModelManager.SpringManorModel
            ?.TeleportPlayerToEntity(e), BlackScreenController_1.BlackScreenController.RemoveBlackScreen(
                "Close", "SpringManorBrochureCompletedView"), UiManager_1.UiManager.ResetToBattleView()
    }
}
exports.SpringManorBrochureCompletedView = SpringManorBrochureCompletedView;
//# sourceMappingURL=SpringManorBrochureCompletedView.js.map
