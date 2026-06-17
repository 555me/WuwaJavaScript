"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiTerrainItem = void 0;
const UE = require("ue"),
    FloroRanchUiItemBase_1 = require("./FloroRanchUiItemBase");
class FloroRanchUiTerrainItem extends FloroRanchUiItemBase_1.FloroRanchUiItemBase {
    constructor() {
        super(...arguments), this.scu = () => {}, this.OnClickPos = () => {
            this.scu?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.OnClickPos]
        ]
    }
    BindClickPosCallback(t) {
        this.scu = t
    }
    async RefreshItem() {
        var t = this.Entity.CheckGetComponent(2)
            .TerrainData;
        await this.SetTextureAsync(t.Icon, this.GetTexture(2))
    }
    GetRewardPopTransform() {
        return this.GetRootActor()
            .GetTransform()
    }
    async PlayShowAnim() {
        await this.RefreshItem(), this.GetTexture(2)
            .SetUIActive(!0), this.GetSprite(1)
            .SetUIActive(!1)
    }
    async PlayHideAnim() {
        this.GetSprite(1)
            .SetUIActive(!0), this.GetTexture(2)
            .SetUIActive(!1), await Promise.resolve()
    }
    SetSelectState(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(t ? 1 : 0)
    }
    SetInteractive(t) {
        this.GetExtendToggle(0)
            ?.SetSelfInteractive(t)
    }
}
exports.FloroRanchUiTerrainItem = FloroRanchUiTerrainItem;
//# sourceMappingURL=FloroRanchUiTerrainItem.js.map
