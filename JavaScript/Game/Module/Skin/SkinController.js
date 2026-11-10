"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkinController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
WeaponInstance_1 = require("../Weapon/WeaponInstance");
EquipBuffItemDetailViewData_1 = require("./Data/EquipBuffItemDetailViewData");
RoleSkinData_1 = require("./Data/RoleSkinData");
ShopSkinData_1 = require("./Data/ShopSkinData");
SkinBuyDetailViewData_1 = require("./Data/SkinBuyDetailViewData");
FlySkinObtainView_1 = require("./FlySkinObtainView");
SkinObtainView_1 = require("./SkinObtainView");
class SkinController extends UiControllerBase_1.UiControllerBase
{
    static OpenObtainSkinView(e, i)
    {
        var a = new SkinObtainView_1.SkinObtainViewData;
        a.ObtainSkinData = e;
        a.OtherRewardData = i, UiManager_1.UiManager.OpenView("SkinObtainView", a)
    }
    static OpenObtainFlySkinView(e, i)
    {
        var a = new FlySkinObtainView_1.FlySkinObtainViewData;
        a.ObtainFlySkinData = e;
        a.OtherRewardData = i, UiManager_1.UiManager.OpenView("FlySkinObtainView", a)
    }
    static OpenBuyRoleSkinDetailView(e)
    {
        var i = new Array;
        for (const n of e)
        {
            const a = ShopSkinData_1.ShopSkinData.Create(n);
            i.push(a)
        }
        const a = SkinBuyDetailViewData_1.SkinBuyDetailViewData.Create(i);
        a.SetPreviewTitle("RoleSkinShopTitle_Text"), UiManager_1.UiManager.OpenView("SkinBuyDetailView", a)
    }
    static OpenBuyRoleSkinPreviewDetailViewByRoleSkinData(e)
    {
        e = SkinBuyDetailViewData_1.SkinBuyDetailViewData.CreateByRoleSkinData(e);
        e.SetPreviewTitle("RoleSkinPreviewTitle_Text"), UiManager_1.UiManager.OpenView("SkinBuyDetailView", e)
    }
    static OpenBuyRoleSkinPreviewDetailViewByActivityRoleSkinData(e, i)
    {
        e = SkinBuyDetailViewData_1.SkinBuyDetailViewData.CreateByRoleSkinData(e);
        e.SetPreviewTitle("RoleSkinPreviewTitle_Text");
        e.SetIsActivityReward(!0), i && e.SetIndex(1), UiManager_1.UiManager.OpenView("SkinBuyDetailView", e)
    }
    static OpenSkinShowView(e)
    {
        UiManager_1.UiManager.OpenView("SkinShowView", e)
    }
    static OpenEquipBuffItemShowView(e, i)
    {
        var a, n;
        t = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId();
        t && (a = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t)) && (a = a.GetRoleSkinId(); a = new RoleSkinData_1.RoleSkinData(a), (n = new EquipBuffItemDetailViewData_1.EquipBuffItemDetailViewData).RoleSkinData = a, n.LoadFromItemId(e), ModelManager_1.ModelManager.BuffItemModel.SetCurrentPreviewItemData(e, t), UiManager_1.UiManager.OpenView("EquipBuffItemDetailView", n))
    }
    static SkipToSkinView(e, i, a; n = -1, t, o, r)
    {
        var l = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e);
        l instanceof WeaponInstance_1.WeaponInstance && (e = {
            RoleId: e,
            TabViewName: i,
            WeaponId: l.GetIncId(),
            NeedLoadRole: a,
            FlySkinId: o,
            FlySkinTab: r,
            SelectRoleSkinId: n
        }, UiManager_1.UiManager.OpenView("SkinRootView", e, t))
    }
    static SkipToCalabashSkinView(e)
    {
        var i, a;
        n = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId();
        n && (i = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(n)) instanceof WeaponInstance_1.WeaponInstance && (a = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(n)?.GetItemId() ?? -1; n = {
            RoleId: n,
            TabViewName: "CalabashSkinTabView",
            WeaponId: i.GetIncId(),
            NeedLoadRole: !0,
            CalabashSkinId: e,
            SelectRoleSkinId: a
        }, UiManager_1.UiManager.OpenView("SkinRootView", n))
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone; this.xkt)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone; this.xkt)
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(20442; e =>
        {
            ModelManager_1.ModelManager.RoleSkinModel.UpdateUnlockRoleSkin(e.bBs), ModelManager_1.ModelManager.RoleSkinModel.UpdateWeaponSkinFirstWearRecord(e.bBs), ModelManager_1.ModelManager.RoleSkinModel.AddRoleSkinNewFlag(e.bBs)
        }), Net_1.Net.Register(26056; e =>
        {
            ModelManager_1.ModelManager.RoleSkinModel.UpdateUnlockRoleSkinDataFull(e.bBs), ModelManager_1.ModelManager.RoleSkinModel.UpdateWeaponSkinFirstWearRecord(e.bBs)
        })
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(20442), Net_1.Net.UnRegister(26056)
    }
    static nTl()
    {
        var e = new Protocol_1.Aki.Protocol.ep_;
        Net_1.Net.Call(26601, Protocol_1.Aki.Protocol.ep_.create(e); e =>
        {
            e && ModelManager_1.ModelManager.RoleSkinModel.UpdateUnlockRoleSkin(e.bBs)
        })
    }
    static CheckCanWearSkinAndShowTip()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(227);
        return e.HasTag(-1371021686) || e.HasTag(1996802261) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInFight_Text"), !1) : e.HasTag(-1504358738) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInSwimming_Text"), !1) : e.HasTag(504239013) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInClimbing_Text"), !1) : !e.HasTag(40422668) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionMidair_Text"), !1)
    }
}(exports.SkinController = SkinController).xkt = () =>
{
    SkinController.nTl()
};
//# sourceMappingURL=SkinController.js.map
