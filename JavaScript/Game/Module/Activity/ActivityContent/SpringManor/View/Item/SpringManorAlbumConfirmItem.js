"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorAlbumConfirmItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class SpringManorAlbumConfirmItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIText]
        ]
    }
    SetState(e, t) {
        this.GetItem(2)
            ?.SetUIActive(1 === e);
        t = ModelManager_1.ModelManager.SpringManorModel.IsQuestTracking(t);
        0 === e ? t ? this.GetText(5)
            ?.ShowTextNew("PictureAlbum_BtnName_UnTrack") : this.GetText(5)
            ?.ShowTextNew("PictureAlbum_BtnName_Track") : 1 === e && this.GetText(1)
            ?.ShowTextNew("PictureAlbum_BtnName_Receive"), this.SetBtnBg(0 === e)
    }
    SetBtnBg(e) {
        this.GetSprite(3)
            ?.SetUIActive(!e), this.GetSprite(4)
            ?.SetUIActive(e), this.GetText(1)
            ?.SetUIActive(!e), this.GetText(5)
            ?.SetUIActive(e)
    }
}
exports.SpringManorAlbumConfirmItem = SpringManorAlbumConfirmItem;
//# sourceMappingURL=SpringManorAlbumConfirmItem.js.map
