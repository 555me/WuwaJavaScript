"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TotalTopUpPickRoleViewModel = exports.TotalTopUpPageRewardViewModel = exports.TotalTopUpPageViewModel =
    void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InventoryGiftController_1 = require("../../../Inventory/InventoryGiftController"),
    ItemController_1 = require("../../../Item/ItemController"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    TotalTopUpDefine_1 = require("./TotalTopUpDefine");
class TotalTopUpPageViewModel {
    constructor() {
        this.ActData = void 0, this.RewardViewModels = [], this.$Xg = void 0
    }
    get CurrentScore() {
        return this.ActData?.ProgressData.CurrentScore ?? 0
    }
    get NextScore() {
        return this.ActData?.ProgressData.NextScore ?? 0
    }
    get ProgressPercent() {
        var e = this.CurrentScore,
            t = this.NextScore;
        return t <= 0 ? 1 : Math.min(e / t, 1)
    }
    InitData(t) {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("初始化数据"), this.RewardViewModels.length = 0;
        t = (this.ActData = t)
            .RewardDataList;
        if (t.length <= 1) TotalTopUpDefine_1.TotalTopUpUtil.Debug("数据数量异常");
        else {
            let e = 0;
            for (const o of t) {
                TotalTopUpDefine_1.TotalTopUpUtil.Debug("初始化奖励", ["RewardId", o.Id], ["Score", o.Score], ["State", o
                    .State
                ], ["ButtonSlot", o.PreviewButtonRegistry]);
                var i = new TotalTopUpPageRewardViewModel(o, this, e);
                i.InitData(), this.RewardViewModels.push(i), e++
            }
        }
    }
    Claim(e) {
        1 === e.State && (0 !== e.ClaimFunction ? this.uBg(e) : (TotalTopUpDefine_1.TotalTopUpUtil.Debug("请求领取奖励", [
            "RewardId", e.RewardConfigId
        ]), ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.RequestClaim(e
            .RewardConfigId)))
    }
    uBg(e) {
        var t, i = e.ClaimFunction;
        1 === i ? ((t = new TotalTopUpPickRoleViewModel)
            .LoadFromActivityData(this.ActData, e.Index), UiManager_1.UiManager.OpenView(
                "TotalTopUpPickRoleRewardView", t)) : TotalTopUpDefine_1.TotalTopUpUtil.Error("未知的特殊领奖功能", [
            "Function", i
        ])
    }
    Preview(e) {
        var t = ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetRewardConfigById(e.RewardConfigId);
        t ? 4 === e.PreviewFunction ? (TotalTopUpDefine_1.TotalTopUpUtil.Debug("打开摩托车定制界面", ["PreviewId", t
                .MotorPreviewId
            ]), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenMotorGeneralPreviewView(t
                .MotorPreviewId)) : 0 === e.PreviewFunction ? ItemController_1.ItemController.OpenItemTipsByItemId(e
                .RewardItemId, !1) : (t = {
                RewardConfig: t,
                RewardData: this.ActData.RewardDataList[e.Index]
            }, UiManager_1.UiManager.OpenView("TotalTopUpPreviewView", t)) : TotalTopUpDefine_1.TotalTopUpUtil
            .Error("[打开预览界面]预览奖励配置不存在", ["RewardId", e.RewardConfigId])
    }
    GotoStore() {
        const i = this.ActData;
        i && !this.$Xg && (this.$Xg = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
            ?.RequestScoreInfoAsync(), this.$Xg?.then(() => {
                this.$Xg = void 0;
                let e = 100,
                    t = 0;
                TotalTopUpPageViewModel.cBg() ? (e = 1, t = 1) : this.dBg() && (e = 3, t = 0), i
                    .HasRequestedScoreInfo = !0, TotalTopUpDefine_1.TotalTopUpUtil.Debug("跳转商店", ["ShopId",
                        e
                    ], ["TabIndex", t]), ActivityControllerHolder_1.ActivityControllerHolder
                    .TotalTopUpController?.SkipToPayShop(e, t)
            }))
    }
    static cBg() {
        var e = ModelManager_1.ModelManager.WeekCardModel?.GetViewModel(0);
        return !(!e || !e.IsBuyOpen() || e.IsBuy()) && 0 < (ActivityControllerHolder_1.ActivityControllerHolder
            .TotalTopUpController?.GetGoodsScore(e.GetPayShopGoodsId() ?? 0) ?? 0)
    }
    dBg() {
        var e = ModelManager_1.ModelManager.PayShopModel?.GetPayShopTabData(3, 1);
        if (e && !(e.length <= 0))
            for (const i of e)
                if (i && !i.IsSoldOut() && i.IsShowInShop() && !i.CheckIfMonthCardItem()) {
                    var t = this.ActData?.GoodsScoreMap.get(i.GetGoodsId()) ?? 0;
                    if (0 < t) return TotalTopUpDefine_1.TotalTopUpUtil.Debug("发现可购买礼包", ["GoodsId", i
                    .GetGoodsId()], ["Score", t], ["SoldOut", i.IsSoldOut()], ["BoughtCount", i
                            .GetGoodsData()
                            ?.BoughtCount
                        ], ["Limit", i.GetGoodsData()
                            ?.BuyLimit
                        ], ["ShowInShop", i.IsShowInShop()]), !0
                } return !1
    }
}
exports.TotalTopUpPageViewModel = TotalTopUpPageViewModel;
class TotalTopUpPageRewardViewModel {
    constructor(e, t, i = 0) {
        this.$Tt = e, this.mBg = t, this.Index = i, this.ActivityId = 0, this.IconPath = "", this.PreviewFunction =
            0, this.PreviewContentId = "", this.ShowCheckItem = !1, this.ClaimFunction = 0, this.ActivityId = t
            .ActData?.Id ?? 0
    }
    get Score() {
        return this.$Tt?.Score ?? 0
    }
    get State() {
        return this.$Tt?.State ?? 0
    }
    get RewardConfigId() {
        return this.$Tt?.Id ?? 0
    }
    get RewardItemId() {
        return this.$Tt?.FirstItemId ?? 0
    }
    get RewardCount() {
        return this.$Tt?.FirstItemCount ?? 0
    }
    InitData() {
        var e, t = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(this.$Tt?.FirstItemId ?? 0);
        t ? this.$Tt ? (this.IconPath = t.Icon, t = this.$Tt.Id, e = ConfigManager_1.ConfigManager.TotalTopUpConfig
                .GetRewardConfigById(t), this.PreviewContentId = e?.PreviewContentId ?? "", this.PreviewFunction = e
                ?.PreviewFunction ?? 0, this.ClaimFunction = e?.ClaimFunction ?? 0, this.ShowCheckItem = e
                ?.ShowPreviewIcon ?? !1, TotalTopUpDefine_1.TotalTopUpUtil.Debug("初始化奖励Config", ["ConfigMain",
                        void 0 === ConfigManager_1.ConfigManager.TotalTopUpConfig ? "null" : "exist"
                    ], ["ConfigId", t], ["PreviewFunction", e?.PreviewFunction], ["ClaimFunction", e
                    ?.ClaimFunction], ["ShowPreview", e?.ShowPreviewIcon])) : TotalTopUpDefine_1.TotalTopUpUtil
            .Error("奖励数据不存在") : TotalTopUpDefine_1.TotalTopUpUtil.Error("奖励物品配置不存在", ["ItemId", this.$Tt
                ?.FirstItemId
            ])
    }
    Claim() {
        this.mBg?.Claim(this)
    }
    PreviewReward() {
        this.mBg?.Preview(this)
    }
}
exports.TotalTopUpPageRewardViewModel = TotalTopUpPageRewardViewModel;
const FULL_CHAIN = 6;
class TotalTopUpPickRoleViewModel {
    constructor() {
        this.$Tt = void 0, this.GFg = new Map, this.Aqg = 0, this.ItemDataList = [], this.SelectedIndex = -1, this
            .CanClaim = !1, this.IsRole = !1, this.CurrentRoleId = 0, this.CurrentRoleOwned = !1, this
            .CurrentRoleChainNum = 0, this.CurrentIsFullChain = !1, this.CurrentItemId = 0, this.CurrentItemCount =
            0, this.CurrentSelectItemConfigData = void 0, this.FirstCanClaimIndex = -1, this.Dqg = void 0, this
            .Uqg = (e, t) => {
                ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.RequestClaim(e, t)
            }, this.xqg = (e, t) => {
                InventoryGiftController_1.InventoryGiftController.SendItemGiftUseRequest(this.Aqg, 1, [t])
            }, this.PreviewAllRoles = () => {
                if (!(this.CurrentRoleId <= 0)) {
                    var e = [];
                    for (const i of this.ItemDataList) 0 < i.RoleId && e.push(i.RoleId);
                    if (0 === e.length) TotalTopUpDefine_1.TotalTopUpUtil.Error("[PreviewAllRoles]预览角色失败，未找到角色数据");
                    else {
                        let i = 0;
                        var t = e.map(e => {
                                var t = ConfigManager_1.ConfigManager.GachaConfig?.GetGachaTextureInfo(e);
                                if (t) return e === this.CurrentRoleId && (i = t.TrialId), t.TrialId;
                                TotalTopUpDefine_1.TotalTopUpUtil.Error("[PreviewAllRoles]预览角色失败，找不到角色Trial配置",
                                    ["RoleId", e])
                            })
                            .filter(e => void 0 !== e);
                        RoleController_1.RoleController.OpenRoleMainView(1, i, t)
                    }
                }
            }
    }
    LoadFromActivityData(e, t) {
        this.$Tt = e.RewardDataList[t];
        var i, e = e.RewardDataList[t];
        e && void 0 !== e.TotalTopUpRolePackageData ? (i = e.TotalTopUpRolePackageData, this.Bqg(i), this.Dqg = this
            .Uqg) : TotalTopUpDefine_1.TotalTopUpUtil.Error("加载角色选择数据失败，奖励数据不存在", ["RewardIndex", t], [
            "PackageData", e.TotalTopUpRolePackageData ? "exist" : "null"
        ])
    }
    LoadFromGiftPackageInBag(e) {
        this.Bqg(e), this.Dqg = this.xqg
    }
    Bqg(e) {
        this.GFg.clear(), this.Aqg = e.GiftBagItemId;
        for (const a of e.RoleList) {
            var t = this.ckg(a),
                i = this.FFg(a),
                i = {
                    Index: this.ItemDataList.length,
                    ItemCount: 1,
                    ItemId: 0,
                    RoleId: a,
                    RoleChain: t,
                    RoleOwned: i,
                    CanClaim: t < FULL_CHAIN
                };
            this.ItemDataList.push(i);
            const r = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(a);
            r && this.GFg.set(a, r)
        }
        var o = {
            Index: this.ItemDataList.length,
            ItemId: e.ItemId,
            ItemCount: e.ItemCount,
            RoleId: 0,
            RoleChain: 0,
            RoleOwned: !1,
            CanClaim: !0
        };
        this.ItemDataList.push(o);
        const r = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(e.ItemId);
        r && this.GFg.set(e.ItemId, r);
        for (let e = 0; e < this.ItemDataList.length; e++)
            if (this.ItemDataList[e].CanClaim) {
                this.FirstCanClaimIndex = e;
                break
            }
    }
    SelectItem(e) {
        this.SelectedIndex = e;
        e = this.ItemDataList[e];
        this.IsRole = 0 < e.RoleId, this.CurrentRoleId = e.RoleId, this.CurrentRoleChainNum = e.RoleChain, this
            .CurrentIsFullChain = this.CurrentRoleChainNum >= FULL_CHAIN, this.CurrentRoleOwned = e.RoleOwned, this
            .CurrentItemId = e.ItemId, this.CurrentItemCount = e.ItemCount, this.CanClaim = e.CanClaim, this
            .CurrentSelectItemConfigData = this.GFg.get(0 < e.RoleId ? e.RoleId : e.ItemId)
    }
    Claim(t) {
        if (this.CanClaim) {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(449),
                o = this.ItemDataList[this.SelectedIndex];
            const r = 0 < o.RoleId ? o.RoleId : o.ItemId,
                a = this.$Tt?.Id ?? 0;
            let e = void 0;
            e = (0 < o.RoleId ? ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(o.RoleId) : ConfigManager_1
                    .ConfigManager.InventoryConfig?.GetItemConfigData(o.ItemId))
                ?.Name;
            o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e ?? "");
            i.SetTextArgs(o);
            i.FunctionMap.set(2, () => {
                this.Dqg?.(a, r), t()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        }
    }
    ckg(e) {
        var t = ModelManager_1.ModelManager.RoleModel;
        return t?.IsRoleOwned(e) && t?.GetRoleInstanceById(e) ? (t = ModelManager_1.ModelManager.RoleModel
            ?.GetRoleLeftResonantCountWithInventoryItem(e) ?? 0, (ConfigManager_1.ConfigManager
                .RoleResonanceConfig?.GetResonanceMaxLevel() ?? 0) - t) : 0
    }
    FFg(e) {
        return ModelManager_1.ModelManager.RoleModel?.IsRoleOwned(e) ?? !1
    }
}
exports.TotalTopUpPickRoleViewModel = TotalTopUpPickRoleViewModel;
//# sourceMappingURL=TotalTopUpViewModel.js.map
