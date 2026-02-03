"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotMobileView = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    AutoPilotView_1 = require("./AutoPilotView");
class AutoPilotMobileView extends AutoPilotView_1.AutoPilotView {
    constructor() {
        super(...arguments), this.Xxf = void 0, this.oRf = !0, this.Cke = e => {
            this.oRf = !e
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UITexture],
            [4, UE.UIButtonComponent],
            [5, UE.UISpriteTransition],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UITexture]
        ]
    }
    GetSkipBtnCompId() {
        return 0
    }
    GetRideShareBtnCompId() {
        return 6
    }
    GetExitBtnCompId() {
        return 1
    }
    GetPhotoBtnCompId() {
        return 4
    }
    GetMovieBtnCompId() {
        return 2
    }
    GetMovieBtnProgressCompId() {
        return 3
    }
    InitUi() {
        super.InitUi(), this.Ukf()
    }
    InitUiItemAspectOffsetConfig() {
        var e = this.GetButton(0),
            e = (ModelManager_1.ModelManager.AutoPilotModel.GetIsCanShowSkipBtn() && e && this.UiItemOffsetConfig.push({
                UiItem: e.RootUIComp,
                OriginalOffset: Vector2D_1.Vector2D.Create(e.RootUIComp.GetAnchorOffsetX(), e.RootUIComp.GetAnchorOffsetY()),
                OffsetWidthDirection: -1,
                OffsetHeightDirection: -1
            }), this.GetItem(7)),
            e = (e && this.UiItemOffsetConfig.push({
                UiItem: e,
                OriginalOffset: Vector2D_1.Vector2D.Create(e.GetAnchorOffsetX(), e.GetAnchorOffsetY()),
                OffsetWidthDirection: -1,
                OffsetHeightDirection: 1
            }), this.GetButton(1));
        e && this.UiItemOffsetConfig.push({
            UiItem: e.RootUIComp,
            OriginalOffset: Vector2D_1.Vector2D.Create(e.RootUIComp.GetAnchorOffsetX(), e.RootUIComp.GetAnchorOffsetY()),
            OffsetWidthDirection: -1,
            OffsetHeightDirection: -1
        })
    }
    HandleClickSkipBtn() {
        var e;
        ModelManager_1.ModelManager.AutoPilotModel?.IsSkipConfirmBoxShow ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(180)).HasToggle = !0, e.ToggleText = ConfigManager_1.ConfigManager.TextConfig.GetTextById("PlotSkipConfirmToggle"), e.SetToggleFunction(this.Cke), e.FunctionMap.set(2, () => {
            ModelManager_1.ModelManager.AutoPilotModel.IsSkipConfirmBoxShow = this.oRf, ControllerHolder_1.ControllerHolder.AutoPilotController.SkipToTarget()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : ControllerHolder_1.ControllerHolder.AutoPilotController.SkipToTarget()
    }
    Ukf() {
        this.Xxf = this.GetTexture(8)
    }
    UpdateRideShareProgress(e) {
        this.Xxf?.SetFillAmount(e)
    }
}
exports.AutoPilotMobileView = AutoPilotMobileView;
//# sourceMappingURL=AutoPilotMobileView.js.map