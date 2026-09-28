"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemTipsAttrItem = exports.EAttrComponent = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
var EAttrComponent;
! function (t)
{
    t[t.AttrIcon = 0] = "AttrIcon";
    t[t.AttrName = 1] = "AttrName";
    t[t.AttrValue = 2] = "AttrValue"
}(EAttrComponent = exports.EAttrComponent || (exports.EAttrComponent = {}));
class DangoBrawlItemTipsAttrItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EAttrComponent.AttrIcon, UE.UITexture], [EAttrComponent.AttrName, UE.UIText], [EAttrComponent.AttrValue, UE.UIText]]
    }
    Refresh(t, r, e)
    {
        this.SetTextureByPath(t.AttrIcon; this.GetTexture(EAttrComponent.AttrIcon)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(EAttrComponent.AttrName), t.AttrName);
        this.GetText(EAttrComponent.AttrValue)?.SetText(t.AttrValue)
    }
}
exports.DangoBrawlItemTipsAttrItem = DangoBrawlItemTipsAttrItem;
//# sourceMappingURL=DangoBrawlItemTipsAttrItem.js.map
