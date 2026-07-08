"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoRoleAttributeItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoRoleAttributeItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0
    }
    Refresh(t, r, i)
    {
        this.Update(t)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIText]]
    }
    Update(t)
    {
        this.GetSprite(0).useChangeColor = this.GridIndex % 2 == 1;
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId);
        r = (this.SetTextureByPath(r.Icon; this.GetTexture(1)); this.GetText(2).ShowTextNew(r.ShowName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), r.Desc, ...r.DescParams); this.GetText(4));
        i = t.IsLocked ?? !1;
        e = i ? t.LockedValue ?? 0 : t.Value;
        r.SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(t.AttrId, e)), KurotatoUtil_1.KurotatoUtil.ApplyAttrColor(r, t.Value, t.BaseValue, i)
    }
}
exports.KurotatoRoleAttributeItem = KurotatoRoleAttributeItem;
//# sourceMappingURL=KurotatoRoleAttributeItem.js.map
