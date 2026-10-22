"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeDetailRoleTabView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../../../../Ui/Base/UiTabViewBase");
BigElementItem_1 = require("../../../../../../Common/BigElementItem");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
RoverlikeLootCardItem_1 = require("../../Loot/Item/RoverlikeLootCardItem");
RoverlikeRoleAttributeItem_1 = require("./Item/RoverlikeRoleAttributeItem");
class RoverlikeDetailRoleTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.nvt = void 0;
        this.Ety = void 0;
        this.Why = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.SpineSkeletonAnimationComponent], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        e.push(this.Khy());
        this.Ety = new BigElementItem_1.BigElementItem, e.push(this.Ety.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()));
        this.Why = new RoverlikeLootCardItem_1.RoverlikeLootCardItem, e.push(this.Why.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), await Promise.all(e)
    }
    OnStart()
    {
        this.nvt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => new RoverlikeRoleAttributeItem_1.RoverlikeRoleAttributeItem; this.GetItem(6).GetOwner());
        this.U5t()
    }
    U5t()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.GetMainRoleId();
        i = ModelManager_1.ModelManager.RoverlikeModel.InstanceData.RoleType;
        i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleTypeConfig(i);
        t = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(i.ElementId);
        t && (this.GetText(3).SetText(ModelManager_1.ModelManager.FunctionModel.GetPlayerName()); this.Ety?.Refresh(i.ElementId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name); i = UE.Color.FromHex(t.ElementColor); this.GetText(2).SetColor(i); this.FFd(e); this.Qhy())
    }
    FFd(e)
    {
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        r = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()).GetParamConfig().AttributeList;
        o = [];
        for (let e = 0; i = r.length; e < i; e++)
        {
            var a = r[e];
            l = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(a);
            l && (l = {
                Id: a,
                IsRatio: l.IsPercent,
                CurValue: t.GetShowAttributeValueById(a),
                BgActive: 2 < i && e % 2 == 0
            }, o.push(l))
        }
        this.nvt.RefreshByData(o, void 0, !0)
    }
    Qhy()
    {
        var e = (ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetLootItemList() ?? []).at(0);
        e ? (this.Why?.Refresh(e); this.GetItem(4)?.SetUIActive(!0)) : this.GetItem(4)?.SetUIActive(!1)
    }
    async Khy()
    {
        var e, i, t;
        r = ModelManager_1.ModelManager.RoverlikeModel.GetMainRoleId();
        r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleConfig(r).RoleSkinId;
        0 < r && (e = this.GetSpine(0); r = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(r); i = e.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()); t = r.SpineParam, await this.SetSpineAssetByPath(r.FormationSpineAtlas, r.FormationSpineSkeletonData, e); i.SetAnchorOffsetX(t[0]); i.SetAnchorOffsetY(t[1]); i.SetUIItemScale(new UE.Vector(t[2], t[2], t[2])); e.SetAnimation(0, "idle", !0))
    }
}
exports.RoverlikeDetailRoleTabView = RoverlikeDetailRoleTabView;
//# sourceMappingURL=RoverlikeDetailRoleTabView.js.map
