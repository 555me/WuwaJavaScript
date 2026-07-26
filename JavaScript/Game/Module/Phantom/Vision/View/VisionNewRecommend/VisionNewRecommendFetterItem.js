"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FetterIconItem = exports.VisionNewRecommendFetterItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
class VisionNewRecommendFetterItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Mli = void 0;
        this.OnSelectedCallback = void 0;
        this.NDo = () =>
        {
            return new FetterIconItem
        };
        this.N8e = e =>
        {
            1 === e && this.OnSelectedCallback?.(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UILayoutBase], [2, UE.UIText]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        var e = this.GetExtendToggle(0);
        e?.SetToggleState(0);
        e.bLockStateOnSelect = !0;
        this.Mli = new GenericLayout_1.GenericLayout(this.GetLayoutBase(1); this.NDo)
    }
    Refresh(e, t, r)
    {
        this.Mli.RefreshByData(e.BuildFetterItemDataList());
        this.R5v(e.GetUsageText())
    }
    R5v(e)
    {
        this.GetText(2)?.SetText(e)
    }
    OnSelected(e)
    {
        this.EUt(!0, e)
    }
    OnDeselected(e)
    {
        this.EUt(!1, e)
    }
    EUt(e, t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, t)
    }
    GetKey(e, t)
    {
        return e.GetRecommendFetterGroupId()
    }
}
exports.VisionNewRecommendFetterItem = VisionNewRecommendFetterItem;
class FetterIconItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIItem]]
    }
    Refresh(e, t, r)
    {
        var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.GroupId);
        this.TrySetTextureByPath(s?.FetterElementPath; this.GetTexture(0));
        this.GetText(1)?.SetText("" + e.Count);
        this.GetText(1)?.SetUIActive(0 < e.Count);
        this.GetItem(2)?.SetUIActive(0 !== r)
    }
}
exports.FetterIconItem = FetterIconItem;
//# sourceMappingURL=VisionNewRecommendFetterItem.js.map
