"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSeasonOverviewItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
WheelTowerSeasonMedalSmallItem_1 = require("./WheelTowerSeasonMedalSmallItem");
WheelTowerStageMedalSmallItem_1 = require("./WheelTowerStageMedalSmallItem");
class WheelTowerSeasonOverviewItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Y5c = 0;
        this.Z_v = void 0;
        this.w0f = void 0;
        this.NTt = void 0;
        this.j_v = () => new WheelTowerSeasonMedalSmallItem_1.WheelTowerSeasonMedalSmallItem;
        this.uD_ = () => new WheelTowerStageMedalSmallItem_1.WheelTowerStageMedalSmallItem;
        this.nuv = () =>
        {
            this.NTt?.(this.Y5c)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIHorizontalLayout], [8, UE.UIItem], [9, UE.UIHorizontalLayout], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.nuv]]
    }
    OnStart()
    {
        this.Z_v = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7); this.j_v; this.GetItem(8).GetOwner());
        this.w0f = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9); this.uD_; this.GetItem(10).GetOwner())
    }
    Refresh(e, t, i)
    {
        this.Y5c = e;
        var r = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetSeasonConfig(e);
        r && (this.abv(r); this.hbv(e); this.SetSelected(t))
    }
    abv(e)
    {
        this.GetText(2)?.SetText("S" + this.Y5c), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.Name);
        this.GetText(3)?.SetText(e.StartVersionId + "-" + e.EndVersionId);
        this.SetTextureByPath(e.BossPortrait; this.GetTexture(1));
        e = this.Y5c === ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId();
        this.GetItem(12)?.SetUIActive(e);
        this.GetItem(14)?.SetUIActive(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), "NewTower_CurrentSeason")
    }
    hbv(e)
    {
        var t = ModelManager_1.ModelManager.WheelTowerModel;
        i = t.GetSeasonMedalGroupList(e, 0);
        t = t.GetSeasonMedalGroupList(e, 1);
        e = i.filter(e => 0 !== e.CurrentMedalId);
        r = t.filter(e => 0 !== e.CurrentMedalId);
        s = 0 < e.length || 0 < r.length;
        e = (this.GetItem(5)?.SetUIActive(s); this.GetItem(6)?.SetUIActive(!s); this.Z_v?.SetActive(0 < e.length); this.w0f?.SetActive(0 < r.length); this.Z_v?.RefreshByData(e.map(e => (
        {
            GroupId: e.GroupId
        }))); this.w0f?.RefreshByData(r.map(e => (
        {
            GroupId: e.GroupId
        }))), s && i.every(e => 0 !== e.CurrentMedalId) && t.every(e => 0 !== e.CurrentMedalId));
        this.GetItem(11)?.SetUIActive(e);
        this.GetItem(15)?.SetUIActive(e)
    }
    GetKey()
    {
        return this.Y5c
    }
    SetSelected(e)
    {
        this.GetExtendToggle(0)?.SetToggleState(e ? 1 : 0, !1, !1, !0)
    }
    SetClickCallback(e)
    {
        this.NTt = e
    }
}
exports.WheelTowerSeasonOverviewItem = WheelTowerSeasonOverviewItem;
//# sourceMappingURL=WheelTowerSeasonOverviewItem.js.map
