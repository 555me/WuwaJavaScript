"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevDetailItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    AdventureGuideController_1 = require("../../../AdventureGuide/AdventureGuideController"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevUtils_1 = require("../RoleDevUtils"),
    RoleDevDetailSubItemList_1 = require("./RoleDevDetailSubItemList");
class RoleDevDetailItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.gnd = void 0, this.Pe = void 0, this.DLu = void 0, this.z4d = !1, this.Nhd =
        () => new RoleDevDetailSubItemList_1.RoleDevDetailSubItemList, this.OnBtnTrack = () => {
            var e = this.Pe?.ItemGroup[0].ItemId ?? 0,
                t = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e),
                i = t?.SpecialJumpGroup ?? 0;
            0 < i && ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByPreOpenId(i) ?
                this.oql(i) : (i = this.Pe?.ButtonType ?? -1, ControllerHolder_1.ControllerHolder
                    .RoleDevController.LogRoleDevSubPageClick(this.Pe?.RoleId ?? 0, this.Pe?.MainPage ?? 0,
                        i), 22 === i && this.kqf(e) || (i = t?.JumpGroup ?? [], e = RoleDevUtils_1
                        .RoleDevUtils.GetFirstUnlockedTeleportId(i), this._xd(e)))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner())
    }
    OnStart() {
        this.gnd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.Nhd)
    }
    Refresh(e) {
        this.Pe = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Title);
        var t = e.ItemGroup.map(e => RoleDevDetailSubItemList_1.RoleDevDetailSubItemList.CreateMaterialData(e
                .ItemId, e.RequiredCount)),
            t = (this.gnd?.RefreshByData(t), t.every(e => e.RequiredCount <= (ModelManager_1.ModelManager
                .InventoryModel?.GetItemCountByConfigId(e.ItemId) ?? 0)));
        this.z4d = e.ItemGroup.some(e => e.ItemId === ConfigManager_1.ConfigManager.RoleDevConfig
                .GetRoleDevStaticConfig()
                ?.UnknownItemId), this.GetItem(6)
            ?.SetUIActive(t && !this.z4d), this.DLu.SetUiActive(!this.z4d), this.DLu.SetLocalTextNew(this.z4d ?
                "RoleProject_Access_None" : "RoleProject_Button03"), this.DLu?.SetFunction(this.OnBtnTrack),
            this.DLu?.SetEnableClick(this.J4d()), this.GetItem(5)
            ?.SetUIActive(this.z4d), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                "RoleProject_Access_None"), this.hKd(e)
    }
    hKd(e) {
        const t = ConfigManager_1.ConfigManager.RoleDevConfig;
        if (t) {
            const o = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
                ?.UnknownItemId;
            var i, e = e.ItemGroup.some(e => {
                    return e.ItemId !== o && 5 === t.GetItemJumpGroupConfig(e.ItemId)
                        ?.ItemType
                }),
                r = this.GetText(1);
            e ? (r?.SetUIActive(!0), e = ConfigManager_1.ConfigManager.ExchangeRewardConfig
                .GetExchangeShareConfig(1), i = ModelManager_1.ModelManager.ExchangeRewardModel
                .GetExchangeRewardShareCount(1), i = (e = e.MaxCount) - i, LguiUtil_1.LguiUtil.SetLocalText(
                    r, AdventureGuideController_1.RECEIVED_COUNT, i + "/" + e)) : r?.SetUIActive(!1)
        }
    }
    J4d() {
        if (this.Pe?.ItemGroup) {
            const t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
                ?.UnknownItemId;
            return !this.Pe.ItemGroup.some(e => e.ItemId === t)
        }
        return !0
    }
    kqf(e) {
        var t = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e);
        if (t) {
            e = this.Pe?.RoleId, e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProjectConfig(e);
            if (e && e.SkillItemJumpType) {
                var i = t.JumpGroup ?? [];
                for (const o of e.SkillItemJumpType)
                    if (o && !(o.ArrayInt.length < 2)) {
                        var r = o.ArrayInt[0];
                        if (r === t.ItemType) {
                            r = i[o.ArrayInt[1]];
                            if (r && RoleDevUtils_1.RoleDevUtils.CheckAccessPathUnlocked(r)) return this._xd(r),
                                !0
                        }
                    }
            }
        }
        return !1
    }
    _xd(e) {
        SkipTaskManager_1.SkipTaskManager.RunByConfigId(e, this.Pe?.ItemGroup[0].ItemId ?? 0)
    }
    oql(e) {
        var t;
        ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel() ? ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("CantUseInMultiplayerMode") : void 0 !== (t =
                ConfigManager_1.ConfigManager.AdventureModuleConfig.GetPreOpenDetectionConfById(e)) && (t
                .Spoiler ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(380))
                    .FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.AdventureGuideController
                            .HandlePreOpenDetectionByPreOpenId(e)
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetectionByPreOpenId(
                    e))
    }
}
exports.RoleDevDetailItem = RoleDevDetailItem;
//# sourceMappingURL=RoleDevDetailItem.js.map
