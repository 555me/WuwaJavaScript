"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpPickRoleViewModel = exports.TotalTopUpPageRewardViewModel = exports.TotalTopUpPageViewModel = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
TotalTopUpDefine_1 = require("./TotalTopUpDefine");
class TotalTopUpPageViewModel
{
    constructor()
    {
        this.ActData = void 0;
        this.RewardViewModels = [];
        this.UTM = [];
        this.BTM = new Map;
        this.$Xg = void 0
    }
    get CurrentScore()
    {
        return this.ActData?.ProgressData.CurrentScore ?? 0
    }
    get RotationList()
    {
        return this.UTM
    }
    HasRotation(t)
    {
        return this.BTM.has(t)
    }
    GetRotation(t)
    {
        return this.BTM.get(t)
    }
    GetRewardViewModel(e)
    {
        return this.RewardViewModels.find(t => t.RewardConfigId === e)
    }
    GetRewardScore(t)
    {
        return this.ActData?.RewardDataMap.get(t)?.Score ?? 0
    }
    get NextScore()
    {
        return this.ActData?.ProgressData.NextScore ?? 0
    }
    get ProgressPercent()
    {
        var t = this.CurrentScore;
        e = this.NextScore;
        return e <= 0 ? 1 : Math.min(t / e, 1)
    }
    InitData(e, i)
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("初始化数据");
        this.RewardViewModels.length = 0;
        e = (this.ActData = e).RewardDataList;
        if (e.length <= 1) TotalTopUpDefine_1.TotalTopUpUtil.Debug("数据数量异常");
        else
        {
            let t = 0;
            for (const r of e)
            {
                TotalTopUpDefine_1.TotalTopUpUtil.Debug("初始化奖励", ["RewardId", r.Id], ["Score", r.Score], ["State", r.State], ["ButtonSlot", r.PreviewButtonRegistry]);
                var o = new TotalTopUpPageRewardViewModel(r, this, t);
                o.InitData();
                this.RewardViewModels.push(o), t++
            }
            this.xTM(i)
        }
    }
    xTM(t)
    {
        this.UTM.length = 0;
        this.BTM.clear();
        var e = ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetRotationListByActivityId(t);
        if (TotalTopUpDefine_1.TotalTopUpUtil.Debug("加载轮播配置", ["ActivityId", t], ["HasTotalTopUpConfig", void 0 !== ConfigManager_1.ConfigManager.TotalTopUpConfig], ["RotationListIsUndefined", void 0 === e], ["RotationListLength", e?.length ?? -1]), e && 0 !== e.length)
        {
            for (const i of e) this.UTM.push(i);
            this.BTM.set(i.Id, i);
            this.UTM.sort((t, e) => e.Sort - t.Sort)
        }
    }
    Claim(t)
    {
        1 === t.State && (0 !== t.ClaimFunction ? this.uBg(t) : (TotalTopUpDefine_1.TotalTopUpUtil.Debug("请求领取奖励", ["RewardId", t.RewardConfigId]), ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.RequestClaim(t.RewardConfigId)))
    }
    uBg(t)
    {
        var e;
        i = t.ClaimFunction;
        1 === i ? ((e = new TotalTopUpPickRoleViewModel).LoadFromActivityData(this.ActData, t.Index), UiManager_1.UiManager.OpenView("TotalTopUpPickRoleRewardView", e)) : TotalTopUpDefine_1.TotalTopUpUtil.Error("未知的特殊领奖功能", ["Function", i])
    }
    Preview(t)
    {
        var e = ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetRewardConfigById(t.RewardConfigId);
        e ? 4 === t.PreviewFunction ? (TotalTopUpDefine_1.TotalTopUpUtil.Debug("打开摩托车定制界面", ["PreviewId", e.MotorPreviewId]), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenMotorGeneralPreviewView(e.MotorPreviewId)) : 0 === t.PreviewFunction ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t.RewardItemId, !1) : 8 === t.PreviewFunction ? UiManager_1.UiManager.OpenView("SpecialItemSummonShowView", t.RewardItemId) : 9 === t.PreviewFunction ? ControllerHolder_1.ControllerHolder.RoleController.OpenOrnamentPreviewView(t.RewardItemId, void 0) : (e = {
            RewardConfig: e,
            RewardData: this.ActData.RewardDataList[t.Index]
        }, UiManager_1.UiManager.OpenView("TotalTopUpPreviewView", e)) : TotalTopUpDefine_1.TotalTopUpUtil.Error("[打开预览界面]预览奖励配置不存在", ["RewardId", t.RewardConfigId])
    }
    GotoStore()
    {
        const i = this.ActData;
        i && !this.$Xg && (this.$Xg = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.RequestScoreInfoAsync(); this.$Xg?.then(() =>
        {
            this.$Xg = void 0;
            let t = 100;
            e = 0;
            TotalTopUpPageViewModel.cBg() ? (t = 1; e = 1) : this.dBg() && (t = 3; e = 0);
            i.HasRequestedScoreInfo = !0, TotalTopUpDefine_1.TotalTopUpUtil.Debug("跳转商店", ["ShopId", t], ["TabIndex", e]), ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.SkipToPayShop(t, e)
        }))
    }
    static cBg()
    {
        var t = ModelManager_1.ModelManager.WeekCardModel?.GetViewModel(0);
        return !(!t || !t.IsBuyOpen() || t.IsBuy()) && 0 < (ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.GetGoodsScore(t.GetPayShopGoodsId() ?? 0) ?? 0)
    }
    dBg()
    {
        var t = ModelManager_1.ModelManager.PayShopModel?.GetPayShopTabData(3, 1);
        if (t && !(t.length <= 0))
            for (const i of t)
                if (i && !i.IsSoldOut() && i.IsShowInShop() && !i.CheckIfMonthCardItem())
                {
                    var e = this.ActData?.GoodsScoreMap.get(i.GetGoodsId()) ?? 0;
                    if (0 < e) return TotalTopUpDefine_1.TotalTopUpUtil.Debug("发现可购买礼包", ["GoodsId";
i.GetGoodsId()], ["Score", e], ["SoldOut", i.IsSoldOut()], ["BoughtCount";
i.GetGoodsData()?.BoughtCount], ["Limit";
i.GetGoodsData()?.BuyLimit], ["ShowInShop", i.IsShowInShop()]), !0
                } return !1
    }
}
exports.TotalTopUpPageViewModel = TotalTopUpPageViewModel;
class TotalTopUpPageRewardViewModel
{
    constructor(t, e; i = 0)
    {
        this.$Tt = t;
        this.mBg = e;
        this.Index = i;
        this.ActivityId = 0;
        this.IconPath = "";
        this.PreviewFunction = 0;
        this.PreviewContentId = "";
        this.ShowCheckItem = !1;
        this.ShowRewardCount = 0;
        this.ClaimFunction = 0;
        this.ActivityId = e.ActData?.Id ?? 0
    }
    get Score()
    {
        return this.$Tt?.Score ?? 0
    }
    get State()
    {
        return this.$Tt?.State ?? 0
    }
    get RewardConfigId()
    {
        return this.$Tt?.Id ?? 0
    }
    get RewardItemId()
    {
        return this.$Tt?.FirstItemId ?? 0
    }
    get RewardCount()
    {
        return this.$Tt?.FirstItemCount ?? 0
    }
    InitData()
    {
        var t;
        e = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(this.$Tt?.FirstItemId ?? 0);
        e ? this.$Tt ? (this.IconPath = e.Icon; e = this.$Tt.Id; t = ConfigManager_1.ConfigManager.TotalTopUpConfig.GetRewardConfigById(e); this.PreviewContentId = t?.PreviewContentId ?? ""; this.PreviewFunction = t?.PreviewFunction ?? 0; this.ClaimFunction = t?.ClaimFunction ?? 0; this.ShowCheckItem = t?.ShowPreviewIcon ?? !1; this.ShowRewardCount = t?.ShowRewardCount ?? 0, TotalTopUpDefine_1.TotalTopUpUtil.Debug("初始化奖励Config", ["ConfigMain", void 0 === ConfigManager_1.ConfigManager.TotalTopUpConfig ? "null" : "exist"], ["ConfigId", e], ["PreviewFunction", t?.PreviewFunction], ["ClaimFunction", t?.ClaimFunction], ["ShowPreview", t?.ShowPreviewIcon])) : TotalTopUpDefine_1.TotalTopUpUtil.Error("奖励数据不存在") : TotalTopUpDefine_1.TotalTopUpUtil.Error("奖励物品配置不存在", ["ItemId";
this.$Tt?.FirstItemId])
    }
    Claim()
    {
        this.mBg?.Claim(this)
    }
    PreviewReward()
    {
        this.mBg?.Preview(this)
    }
}
exports.TotalTopUpPageRewardViewModel = TotalTopUpPageRewardViewModel;
const FULL_CHAIN = 6;
class TotalTopUpPickRoleViewModel
{
    constructor()
    {
        this.$Tt = void 0;
        this.GFg = new Map;
        this.Aqg = 0;
        this.ItemDataList = [];
        this.SelectedIndex = -1;
        this.CanClaim = !1;
        this.IsRole = !1;
        this.CurrentRoleId = 0;
        this.CurrentRoleOwned = !1;
        this.CurrentRoleChainNum = 0;
        this.CurrentIsFullChain = !1;
        this.CurrentItemId = 0;
        this.CurrentItemCount = 0;
        this.CurrentRoleBackgroundPath = "";
        this.CurrentSelectItemConfigData = void 0;
        this.FirstCanClaimIndex = -1;
        this.Dqg = void 0;
        this.B7M = !1;
        this.Uqg = (t, e) =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.RequestClaim(t, e)
        };
        this.xqg = (t, e) =>
        {
            ControllerHolder_1.ControllerHolder.InventoryGiftController.SendItemGiftUseRequest(this.Aqg, 1, [e])
        };
        this.PreviewAllRoles = () =>
        {
            if (!(this.CurrentRoleId <= 0))
            {
                var t = [];
                for (const i of this.ItemDataList) 0 < i.RoleId && t.push(i.RoleId);
                if (0 === t.length) TotalTopUpDefine_1.TotalTopUpUtil.Error("[PreviewAllRoles]预览角色失败，未找到角色数据");
                else
                {
                    let i = 0;
                    var e = t.map(t =>
                    {
                        var e = ConfigManager_1.ConfigManager.GachaConfig?.GetGachaTextureInfo(t);
                        if (e) return t === this.CurrentRoleId && (i = e.TrialId), e.TrialId;
                        TotalTopUpDefine_1.TotalTopUpUtil.Error("[PreviewAllRoles]预览角色失败，找不到角色Trial配置", ["RoleId", t])
                    }).filter(t => void 0 !== t);
                    ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainView(1, i, e)
                }
            }
        }
    }
    get IsFromActivity()
    {
        return this.B7M
    }
    LoadFromActivityData(t, e)
    {
        this.B7M = !0;
        this.$Tt = t.RewardDataList[e];
        var i;
        t = t.RewardDataList[e];
        t && void 0 !== t.TotalTopUpRolePackageData ? (i = t.TotalTopUpRolePackageData; this.Bqg(i); this.Dqg = this.Uqg) : TotalTopUpDefine_1.TotalTopUpUtil.Error("加载角色选择数据失败，奖励数据不存在", ["RewardIndex", e], ["PackageData", t.TotalTopUpRolePackageData ? "exist" : "null"])
    }
    LoadFromGiftPackageInBag(t)
    {
        this.B7M = !1;
        this.Bqg(t);
        this.Dqg = this.xqg
    }
    Bqg(t)
    {
        this.GFg.clear();
        this.Aqg = t.GiftBagItemId;
        for (const a of t.RoleList)
        {
            var e = this.ckg(a);
            i = this.FFg(a);
            i = {
                Index: this.ItemDataList.length,
                ItemCount: 1,
                ItemId: 0,
                RoleId: a,
                RoleChain: e,
                RoleOwned: i,
                CanClaim: e < FULL_CHAIN
            };
            this.ItemDataList.push(i);
            const r = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(a);
            r && this.GFg.set(a, r)
        }
        var o = {
            Index: this.ItemDataList.length,
            ItemId: t.ItemId,
            ItemCount: t.ItemCount,
            RoleId: 0,
            RoleChain: 0,
            RoleOwned: !1,
            CanClaim: !0
        };
        this.ItemDataList.push(o);
        const r = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(t.ItemId);
        r && this.GFg.set(t.ItemId, r);
        for (let t = 0; t < this.ItemDataList.length; t++)
            if (this.ItemDataList[t].CanClaim)
            {
                this.FirstCanClaimIndex = t;
                break
            }
    }
    SelectItem(t)
    {
        this.SelectedIndex = t;
        t = this.ItemDataList[t];
        this.IsRole = 0 < t.RoleId;
        this.CurrentRoleId = t.RoleId;
        this.CurrentRoleChainNum = t.RoleChain;
        this.CurrentIsFullChain = this.CurrentRoleChainNum >= FULL_CHAIN;
        this.CurrentRoleOwned = t.RoleOwned;
        this.CurrentItemId = t.ItemId;
        this.CurrentItemCount = t.ItemCount;
        this.CanClaim = t.CanClaim;
        this.CurrentSelectItemConfigData = this.GFg.get(0 < t.RoleId ? t.RoleId : t.ItemId);
        this.CurrentRoleBackgroundPath = ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetRoleViewConfigByRoleIdOrItemId(0 < t.RoleId ? t.RoleId : t.ItemId)?.RoleBackgroundPath ?? ""
    }
    Claim(e)
    {
        if (this.CanClaim)
        {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(449);
            o = this.ItemDataList[this.SelectedIndex];
            const r = 0 < o.RoleId ? o.RoleId : o.ItemId;
            a = this.$Tt?.Id ?? 0;
            let t = void 0;
            t = (0 < o.RoleId ? ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(o.RoleId) : ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(o.ItemId))?.Name;
            o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t ?? "");
            i.SetTextArgs(o);
            i.FunctionMap.set(2, () =>
            {
                this.Dqg?.(a, r), e()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        }
    }
    ckg(t)
    {
        var e = ModelManager_1.ModelManager.RoleModel;
        return e?.IsRoleOwned(t) && e?.GetRoleInstanceById(t) ? (e = ModelManager_1.ModelManager.RoleModel?.GetRoleLeftResonantCountWithInventoryItem(t) ?? 0, (ConfigManager_1.ConfigManager.RoleResonanceConfig?.GetResonanceMaxLevel() ?? 0) - e) : 0
    }
    FFg(t)
    {
        return ModelManager_1.ModelManager.RoleModel?.IsRoleOwned(t) ?? !1
    }
}
exports.TotalTopUpPickRoleViewModel = TotalTopUpPickRoleViewModel;
//# sourceMappingURL=TotalTopUpViewModel.js.map
