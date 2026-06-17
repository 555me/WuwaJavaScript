"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisChatRightItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    InfoDisplayController_1 = require("../../../InfoDisplay/InfoDisplayController");
class ArtemisChatRightItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.nlf = void 0, this.slf = () => {
            this.nlf && (ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentOpenInformationTexture(this
                .nlf), InfoDisplayController_1.InfoDisplayController.OpenInfoDisplayImgView())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISizeControlByOther],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UITexture]
        ], this.BtnBindInfo = [
            [8, this.slf]
        ]
    }
    OnStart() {
        this.GetText(0)
            ?.SetUIActive(!1), this.GetSprite(5)
            ?.SetUIActive(!1), this.GetItem(7)
            ?.SetUIActive(!1), this.GetSprite(6)
            ?.SetUIActive(!1)
    }
    SetContent(e) {
        var t;
        e && (this.Cef(), this.GetUiSizeControlByOther(3)
            .GetRootComponent()
            .SetUIActive(0 < e.Content?.length), e.Content && 0 < e.Content?.length && this.GetText(4)
            ?.ShowTextNew(e.Content), t = !!(e.PicturePath && 0 < e.PicturePath?.length), this.nlf = e
            .PicturePath, this.GetButton(8)
            ?.RootUIComp.SetUIActive(t), t = e.PicturePath && 0 === e.PicturePath?.length ? e.PicturePath :
            void 0, this.TrySetTextureByPath(t, this.GetTexture(9)))
    }
    Cef() {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(4),
            e = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(e);
        const t = this.GetTexture(1);
        t?.SetUIActive(!1), e && (this.SetTextureShowUntilLoaded(e.GetRoleHeadIconCircle(), t, () => {
                t?.SetUIActive(!0)
            }), this.GetText(2)
            ?.ShowTextNew("Activity_ArtemisChatRoverName"))
    }
}
exports.ArtemisChatRightItem = ArtemisChatRightItem;
//# sourceMappingURL=ArtemisChatRightItem.js.map
