"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookTitleTemplateData = exports.DangoBrawlHandBookTitleItem = void 0;
const UE = require("ue");
SyncGridProxyAbstract_1 = require("../../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class DangoBrawlHandBookTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText]]
    }
    Refresh(t)
    {
        this.SetTextureByPath(t.Icon; this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Title)
    }
}
exports.DangoBrawlHandBookTitleItem = DangoBrawlHandBookTitleItem;
class DangoBrawlHandBookTitleTemplateData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 0
    }
    CreateProxy()
    {
        return new DangoBrawlHandBookTitleItem
    }
}
exports.DangoBrawlHandBookTitleTemplateData = DangoBrawlHandBookTitleTemplateData;
//# sourceMappingURL=DangoBrawlHandBookTitleItem.js.map
