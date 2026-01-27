"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotPcView = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    AutoPilotView_1 = require("./AutoPilotView");
class AutoPilotPcView extends AutoPilotView_1.AutoPilotView {
    constructor() {
        super(...arguments), this.r6m = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UITexture],
            [3, UE.UISpriteTransition],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem]
        ]
    }
    GetSkipBtnCompId() {
        return 4
    }
    GetRideShareBtnCompId() {
        return 6
    }
    GetExitBtnCompId() {
        return 7
    }
    GetPhotoBtnCompId() {
        return 0
    }
    GetMovieBtnCompId() {
        return 1
    }
    GetMovieBtnProgressCompId() {
        return 2
    }
    InitUi() {
        super.InitUi(), this.hPf()
    }
    InitUiItemAspectOffsetConfig() {
        var e = this.GetItem(8);
        e && (e = {
            UiItem: e,
            OriginalOffset: Vector2D_1.Vector2D.Create(e.GetAnchorOffsetX(), e.GetAnchorOffsetY()),
            OffsetWidthDirection: -1,
            OffsetHeightDirection: 1
        }, this.UiItemOffsetConfig.push(e))
    }
    HandleClickSkipBtn() {
        ControllerHolder_1.ControllerHolder.AutoPilotController.SkipToTarget()
    }
    hPf() {
        this.r6m = this.GetButton(5), this.r6m?.OnClickCallBack.Bind(this.OnClickPhotoBtn)
    }
    RefreshUiVisible() {
        super.RefreshUiVisible(), this.lPf()
    }
    RefreshUiByIsMovieModeHideUi() {
        super.RefreshUiByIsMovieModeHideUi(), this.lPf()
    }
    RefreshUiByIsInMovieMode() {
        super.RefreshUiByIsInMovieMode(), this.RefreshPhotoBtnVisible(), this.lPf()
    }
    lPf() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode();
        this.r6m?.RootUIComp?.SetUIActive(e && !this.IsMovieModeHideUi)
    }
    RefreshPhotoBtnVisible() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode();
        this.PhotoBtn?.RootUIComp?.SetUIActive(!e)
    }
}
exports.AutoPilotPcView = AutoPilotPcView;
//# sourceMappingURL=AutoPilotPcView.js.map