"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManagerConfigEditPopItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    PhantomManagerConfigNewFetterItem_1 = require("./PhantomManagerConfigNewFetterItem"),
    PhantomManagerConfigNewSettingItem_1 = require("./PhantomManagerConfigNewSettingItem");
class PhantomManagerConfigEditPopItem extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mlC = new Map, this.ConfigData = void 0, this.CurData = [], this
            .CurrentFetterId = 0, this.FetterCount = 0, this.PhantomConfigEditToggle = void 0, this.aGu =
            void 0, this.ZCC = void 0, this.vlC = () => {
                var e, t;
                !this.ConfigData.CheckDirty() || 1 === this.ConfigData.ConfigViewEditCloseSelect ? this.ylC(!
                    1) : 2 === this.ConfigData.ConfigViewEditCloseSelect ? this.SlC() : ((e =
                            new ConfirmBoxDefine_1.ConfirmBoxDataNew(464))
                        .HasToggle = !0, t = PublicUtil_1.PublicUtil.GetConfigTextByKey(
                            "PhantomProject_CommonText"), e.ToggleText = t, e.IsEscViewTriggerCallBack = !1, e
                        .SetToggleFunction(e => {
                            this.mlC.set(464, e)
                        }), e.FunctionMap.set(1, () => {
                            this.ylC(!1), this.mlC.get(464) && (this.ConfigData.ConfirmBoxLoginSet.add(464),
                                this.ConfigData.ConfigViewEditCloseSelect = 1)
                        }), e.FunctionMap.set(2, () => {
                            this.SlC(), this.mlC.get(464) && (this.ConfigData.ConfirmBoxLoginSet.add(464),
                                this.ConfigData.ConfigViewEditCloseSelect = 2)
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.SlC = () => {
                const t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                        .Proto_PhantomBattleConfigApplyPlanWhenSaved)
                    .Get(),
                    i = this.ConfigData.GetFetterConfigIsOpen(this.CurrentFetterId);
                ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanSaveUsePlan(!1, t ?
                        new Set([this.CurrentFetterId]) : new Set)
                    .then(e => {
                        e && (this.ConfigData.DoCacheDataUpdate(!0), t ? (i, ControllerHolder_1
                                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                                        "PhantomProject_OnePlanPreparatory_Des_4")) : ControllerHolder_1
                                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                                    "PhantomProject_OnePlanPreparatory_Des_3"), this.ConfigData.DoLogReport(
                                    [this.CurrentFetterId]), EventSystem_1.EventSystem.Emit(EventDefine_1
                                    .EEventName.OnPhantomConfigManagerDataUpdate, !1)), this.CloseMe(), this
                            .OpenParam.CloseCb()
                    })
            }, this.vXu = () => {
                const t = 463;
                var e, i;
                this.ConfigData.ConfirmBoxLoginSet.has(t) ? this.MlC() : (this.mlC.set(t, !1), (e =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(t))
                    .HasToggle = !0, i = PublicUtil_1.PublicUtil.GetConfigTextByKey(
                        "PhantomProject_CommonText"), e.ToggleText = i, e.SetToggleFunction(e => {
                        this.mlC.set(t, e)
                    }), e.FunctionMap.set(2, () => {
                        this.MlC(), this.mlC.get(t) && this.ConfigData.ConfirmBoxLoginSet.add(t)
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.blC = () => {
                if (this.ConfigData.CheckEditFetterConfigRecommendDirty(this.CurrentFetterId)) {
                    this.ConfigData.SetFetterConfigRecommend(this.CurrentFetterId);
                    for (const e of this.aGu.GetScrollItemList()) e.RefreshState(!0, !0);
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "PhantomProject_OnePlanPreparatory_Des_2")
                } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "PhantomProject_UsePreparatoryPlan_Des_1")
            }, this.xGu = () => new PhantomManagerConfigNewSettingItem_1.PhantomManagerConfigNewSettingItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.vlC],
            [11, this.SlC],
            [9, this.vXu],
            [10, this.blC]
        ]
    }
    async OnBeforeStartAsync() {
        this.ConfigData = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
        var e = this.OpenParam;
        for (const i of e.DataList) {
            var t = {
                FetterId: i.FetterId,
                Cost: i.Cost,
                Count: i.Count,
                ItemId: i.ItemId,
                IsEdit: !0
            };
            this.CurData.push(t)
        }
        this.CurrentFetterId = e.FetterId, this.FetterCount = e.Count, this.PhantomConfigEditToggle =
            new PhantomConfigEditToggle, await this.PhantomConfigEditToggle.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.ZCC = new PhantomManagerConfigNewFetterItem_1
            .PhantomManagerConfigNewFetterItem, this.ZCC.IsSelectOnCb = () => !0, await this.ZCC
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.aGu = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(7), this.xGu)
    }
    OnStart() {
        var e = {
            FetterId: this.CurrentFetterId,
            Count: this.FetterCount
        };
        this.ZCC.Refresh(e, !1, 0), this.aGu.RefreshByData(this.CurData, void 0, !0), this.RefreshState()
    }
    RefreshState() {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.CurrentFetterId),
            e = (this.SetTextureByPath(e.FetterElementPath, this.GetTexture(5)), PublicUtil_1.PublicUtil
                .GetConfigTextByKey(e.FetterGroupName)),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "PhantomProject_PlanName", e), this
                .ConfigData.GetFetterConfigIsOpen(this.CurrentFetterId));
        this.GetTexture(3)
            ?.SetUIActive(!e), this.GetItem(4)
            ?.SetUIActive(e)
    }
    ylC(e) {
        this.ConfigData.DoCacheDataUpdate(e), this.OpenParam.CloseCb(), this.CloseMe()
    }
    MlC() {
        this.ConfigData.ResetFetterConfig(this.CurrentFetterId);
        for (const e of this.aGu.GetScrollItemList()) e.RefreshState(!0, !0);
        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
            "PhantomProject_OnePlanClean_Des_2")
    }
}
exports.PhantomManagerConfigEditPopItem = PhantomManagerConfigEditPopItem;
class PhantomConfigEditToggle extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.EXu = () => {
            var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                    .Proto_PhantomBattleConfigApplyPlanWhenSaved),
                t = e.Get(),
                i = t ? 0 : 1;
            e.Set(!t), this.GetExtendToggle(0)
                ?.SetToggleState(i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.EXu]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_PhantomBattleConfigApplyPlanWhenSaved)
            .Get() ? 1 : 0;
        this.GetExtendToggle(0)
            ?.SetToggleState(e, !1, !1, !0)
    }
}
//# sourceMappingURL=PhantomManagerConfigEditPopItem.js.map
