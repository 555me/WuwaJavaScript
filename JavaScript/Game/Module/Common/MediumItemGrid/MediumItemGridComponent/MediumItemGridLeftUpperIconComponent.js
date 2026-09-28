"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MediumItemGridLeftUpperIconComponent = void 0;
const UE = require("ue");
MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridLeftUpperIconComponent extends MediumItemGridComponent_1.MediumItemGridComponent
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    GetResourceId()
    {
        return "UiItem_ItemElement"
    }
    OnRefresh(e)
    {
        var t;
        e && "" !== e && 0 !== e.length ? (t = this.GetTexture(0); this.SetTextureShowUntilLoaded(e, t); this.SetActive(!0)) : this.SetActive(!1)
    }
}
exports.MediumItemGridLeftUpperIconComponent = MediumItemGridLeftUpperIconComponent;
//# sourceMappingURL=MediumItemGridLeftUpperIconComponent.js.map
