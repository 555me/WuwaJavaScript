"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikePropCardItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
RoverlikeMultiUseGridProxyAbstract_1 = require("./RoverlikeMultiUseGridProxyAbstract");
class RoverlikePropCardItem extends RoverlikeMultiUseGridProxyAbstract_1.RoverlikeMultiUseGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.aWt = void 0;
        this.jCv = e =>
        {
            1 === e && this.$8i && this.aWt?.(this.$8i)
        }
    }
    BindOnItemSelect(e)
    {
        this.aWt = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.jCv]]
    }
    OnStart()
    {
        var e = {
            UiText: this.GetText(3),
            ViewType: 0,
            ReportType: 13
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e);
        this.GetExtendToggle(0).SetSelfInteractive(!1)
    }
    Refresh(e, t, i)
    {
        this.$8i = e;
        var r;
        s = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(e.ConfigId);
        s && (r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(s.Quality)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), s.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), s.Desc, ...s.DescParams), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "RoverRogue_ItemDurationOutGame", s.RoomPassedRequired); this.SetTextureShowUntilLoaded(s.Icon; this.GetTexture(2)); this.SetTextureByPath(r.ItemCard; this.GetTexture(1)), e.IsInGame ? this.Dry(e) : this.Ury())
    }
    OnSelected(e)
    {
        this.GetExtendToggle(0).SetToggleState(1, !1)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(0).SetToggleState(0, !1)
    }
    Ury()
    {
        this.GetItem(7).SetUIActive(!0);
        this.GetItem(8).SetUIActive(!1);
        this.GetItem(9).SetUIActive(!1)
    }
    Dry(e)
    {
        this.GetItem(7).SetUIActive(!1);
        var e = (ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetGainByIncId(e.IncId ?? 0))?.ItemRemainingRooms ?? 0;
        t = e <= 0;
        this.GetItem(8).SetUIActive(!t);
        this.GetItem(9).SetUIActive(t), t || LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "RoverRogue_ItemDurationInGame", e)
    }
}
exports.RoverlikePropCardItem = RoverlikePropCardItem;
//# sourceMappingURL=RoverlikePropCardItem.js.map
