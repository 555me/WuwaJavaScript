"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeMultiUseGridProxyAbstract_1 = require("../../Card/RoverlikeMultiUseGridProxyAbstract");
RoverlikeLootStarItem_1 = require("./RoverlikeLootStarItem");
class RoverlikeLootItem extends RoverlikeMultiUseGridProxyAbstract_1.RoverlikeMultiUseGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$be = void 0;
        this.$8i = void 0;
        this.aWt = void 0;
        this.GetHasRedDot = void 0;
        this.dRv = t =>
        {
            1 === t && this.$8i && this.aWt?.(this.$8i)
        };
        this.zbe = () => new RoverlikeLootStarItem_1.RoverlikeLootStarItem
    }
    BindOnItemSelect(t)
    {
        this.aWt = t
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.dRv]]
    }
    Refresh(e, t, i)
    {
        this.$8i = e;
        var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetLootConfig(e.ConfigId);
        if (r)
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), r.Name);
            this.SetTextureByPath(r.Icon; this.GetTexture(1));
            this.GetItem(6)?.SetUIActive(!e.Unlock);
            this.GetItem(7)?.SetUIActive(e.Unlock && e.IsEquipped);
            var s = this.GetHasRedDot?.(e) ?? !1;
            o = (this.GetItem(5)?.SetUIActive(s), []);
            for (let t = 0; t < r.MaxLevel; t++) o.push(t < e.LootLv);
            this.$be.RefreshByData(o);
            this.GetExtendToggle(0).SetToggleState(t ? 1 : 0, !1)
        }
    }
    OnSelected(t)
    {
        this.GetExtendToggle(0).SetToggleState(1, !1)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0).SetToggleState(0, !1)
    }
    OnStart()
    {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.zbe; this.GetItem(3).GetOwner())
    }
}
exports.RoverlikeLootItem = RoverlikeLootItem;
//# sourceMappingURL=RoverlikeLootItem.js.map
