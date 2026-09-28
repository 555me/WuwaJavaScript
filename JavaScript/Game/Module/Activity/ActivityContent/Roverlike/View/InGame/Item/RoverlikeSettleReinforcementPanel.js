"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSettleReinforcementPanel = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
RoverlikeEntrySmallGridItem_1 = require("./RoverlikeEntrySmallGridItem");
class RoverlikeSettleReinforcementPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.FUv = void 0;
        this.Bco = void 0;
        this.$Uv = () =>
        {
            var e = new RoverlikeEntrySmallGridItem_1.RoverlikeEntrySmallGridItem;
            return e.BindOnItemClick(this.CMf), e
        };
        this.CMf = (e, t) =>
        {
            this.Bco?.(e.ConfigId, t)
        }
    }
    BindOnItemClick(e)
    {
        this.Bco = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIGridLayout], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.FUv = new GenericLayout_1.GenericLayout(this.GetGridLayout(1); this.$Uv; this.GetItem(2).GetOwner())
    }
    Refresh(e)
    {
        this.GetText(0).SetText(e.length.toString());
        var t = [];
        for (const r of e)
        {
            var i = {
                ConfigId: r,
                Type: Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance
            };
            t.push(i)
        }
        e = 0 < t.length;
        this.FUv?.SetActive(e);
        this.GetItem(3)?.SetUIActive(!e), e && this.FUv.RefreshByData(t, void 0, !0)
    }
    SelectByKey(e)
    {
        this.FUv?.SelectGridProxyByKey(e, !1)
    }
    ClearSelect()
    {
        this.FUv?.DeselectCurrentGridProxy()
    }
}
exports.RoverlikeSettleReinforcementPanel = RoverlikeSettleReinforcementPanel;
//# sourceMappingURL=RoverlikeSettleReinforcementPanel.js.map
