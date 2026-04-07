"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PreviewMinoItem = void 0;
const UE = require("ue"),
    TetrisStyleConfigByName_1 = require("../../../../Core/Define/ConfigQuery/TetrisStyleConfigByName"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    SlidingBlocksDefine_1 = require("../SlidingBlocksDefine");
class PreviewMinoItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IsUse = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    OnStart() {
        this.GetSprite(0)?.SetWidth(this.RootItem.GetWidth()), this.GetSprite(0)?.SetHeight(this.RootItem.GetHeight())
    }
    async StartShow(e, i, t, s) {
        this.IsUse = !0;
        i = TetrisStyleConfigByName_1.configTetrisStyleConfigByName.GetConfig(i), i && this.SetSpriteByPath(i.ImagePath, this.GetSprite(0), !1), i = this.RootItem.GetWidth(), e = this.zWC(e), t += e.X, s = -(s + e.Y) * i;
        this.RootItem?.SetAnchorOffsetX(t * i), this.RootItem?.SetAnchorOffsetY(s), await this.ShowAsync()
    }
    async EndShow() {
        this.IsUse = !1, await this.HideAsync()
    }
    zWC(e) {
        var i = {
            X: 0,
            Y: 0
        };
        return e !== SlidingBlocksDefine_1.ETetrominoType.I块 && (i.X = 1, i.Y = 1), i
    }
}
exports.PreviewMinoItem = PreviewMinoItem;
//# sourceMappingURL=PreviewMinoItem.js.map