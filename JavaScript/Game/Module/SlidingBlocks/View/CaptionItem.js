"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CaptionItem = exports.TETRISGAME_HELP_ID = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
exports.TETRISGAME_HELP_ID = 581;
class CaptionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.epp = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(exports.TETRISGAME_HELP_ID)
        }, this.dV1 = () => {
            ControllerHolder_1.ControllerHolder.SlidingBlocksController.SendGameEnd(6)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.epp],
            [3, this.dV1]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        let e = "",
            r = "";
        switch (ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode) {
            case "Normal":
                e = "Tetris3D_title_01", r = "SP_IconCube1";
                break;
            case "Endless":
                e = "Tetris3D_title_02", r = "SP_IconCube2"
        }
        this.GetText(1)
            ?.ShowTextNew(e);
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r);
        await this.SetSpriteAsync(t, this.GetSprite(0), !1), this.GetButton(2)
            ?.RootUIComp.SetUIActive(!0), this.GetButton(3)
            ?.RootUIComp.SetUIActive(!0)
    }
}
exports.CaptionItem = CaptionItem;
//# sourceMappingURL=CaptionItem.js.map
