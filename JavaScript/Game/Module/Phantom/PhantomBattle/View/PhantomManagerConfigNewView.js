"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManageConfigNewView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    PhantomManagerConfigNewFetterItem_1 = require("./Item/PhantomManagerConfigNewFetterItem"),
    PhantomManagerConfigNewSettingItem_1 = require("./Item/PhantomManagerConfigNewSettingItem");
class PhantomManageConfigNewView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.sGu = void 0, this.aGu = void 0, this.jTp = !1, this.ulC = new Map, this
            .clC = [], this.HgC = [], this.uU1 = -1, this.ConfigData = void 0, this.FetterUseBtn = void 0, this
            .LevelSequence = void 0, this.dlC = !1, this.flC = () => {
                var t = this.ConfigData.DownFiveStarSwitch,
                    e = t ? 1 : 0;
                const i = new LogReportDefine_1.PhantomDiscardPlanAutoDiscardFiveReport;
                i.i_type = e ? 2 : 1, this.GetExtendToggle(0)
                    ?.SetToggleState(e, !1, !1, !0), t ? (this.glC(), ControllerHolder_1.ControllerHolder
                        .LogReportController.LogReport(i)) : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(
                            465))
                        .FunctionMap.set(1, () => {
                            this.GetExtendToggle(0)
                                ?.SetToggleState(0)
                        }), e.FunctionMap.set(2, () => {
                            this.glC(), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.PGu = () => {
                var t = new PhantomManagerConfigNewFetterItem_1.PhantomManagerConfigNewFetterItem;
                return t.IsSelectOnCb = this.gDf, t.OnToggleStateChangeFunction = this.Yai, t
            }, this.xGu = () => new PhantomManagerConfigNewSettingItem_1.PhantomManagerConfigNewSettingItem,
            this.gDf = t => this.uU1 === t, this.Yai = t => {
                this.uU1 = t, this.sGu.RefreshByData(this.HgC), this.RefreshNormalState(!0)
            }, this.ClC = () => {
                this.GetLoopScrollViewComponent(1)
                    .StopMovement(), this.sGu.ScrollToGridIndex(this.clC.indexOf(this.uU1)), this.GetItem(12)
                    ?.SetUIActive(!1);
                let t = 0;
                for (const i of this.HgC)
                    if (i.FetterId === this.uU1) {
                        t = i.Count;
                        break
                    } var e = {
                    FetterId: this.uU1,
                    Count: t,
                    DataList: this.ulC.get(this.uU1),
                    CloseCb: this.e0C
                };
                UiManager_1.UiManager.OpenView("PhantomManagerConfigEditPopItem", e)
            }, this.t0C = t => {
                t && (this.uU1 = this.clC[0], this.sGu.ScrollToGridIndex(0)), this.sGu.RefreshByData(this.HgC),
                    this.RefreshNormalState()
            }, this.ElC = () => {
                UiManager_1.UiManager.OpenView("PhantomManagerConfigResetPopItem", this.IlC)
            }, this.IlC = () => {
                this.sGu.RefreshByData(this.HgC, void 0, void 0, !0), this.RefreshNormalState()
            }, this.TlC = () => {
                var t = this.ConfigData.GetPhantomPlanMatchApplyData();
                0 === t.DiscardList.length && 0 === t.LockList.length ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("PhantomProject_Reorganize_Des_5") : UiManager_1
                    .UiManager.OpenView("PhantomManagerConfigRemovePopItem", t), this.ConfigData.DoLogReport([
                        this.uU1
                    ])
            }, this.RlC = () => {
                let t = !1;
                for (const s of this.clC) t = this.ConfigData.SetFetterConfigRecommend(s) || t, t = !this
                    .ConfigData.GetFetterConfigIsOpen(s) || t;
                var e, i;
                t ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(462))
                    .HasToggle = !0, i = PublicUtil_1.PublicUtil.GetConfigTextByKey(
                        "PhantomProject_UsePreparatoryPlan_Des_3"), e.ToggleText = i, this.dlC = !1, e
                    .SetToggleFunction(this.LlC), e.FunctionMap.set(1, () => {
                        this.ConfigData.DoCacheDataUpdate(!1)
                    }), e.FunctionMap.set(2, () => {
                        var t = new Set(this.clC);
                        ControllerHolder_1.ControllerHolder.PhantomBattleController
                            .RequestPhBaPlanSaveUsePlan(!1, t)
                            .then(t => {
                                t ? this.dlC && (t = this.ConfigData.GetPhantomPlanMatchApplyData(),
                                        this.ConfigData.DoApplyOpera(t)) : this.ConfigData
                                    .DoCacheDataUpdate(!1), ControllerHolder_1.ControllerHolder
                                    .ScrollingTipsController.ShowTipsByTextId(
                                        "PhantomProject_UsePreparatoryPlan_Des_4"),
                                    ControllerHolder_1.ControllerHolder.PhantomBattleController
                                    .RequestPhBaPlanSetPlanStatus(this.clC, !0)
                                    .then(t => {
                                        this.RefreshNormalState(), this.sGu.RefreshByData(this
                                            .HgC), this.ConfigData.DoLogReport(this.clC, !0)
                                    })
                            })
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : (
                    this.ConfigData.DoCacheDataUpdate(!1), ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("PhantomProject_UsePreparatoryPlan_Des_1"))
            }, this.LlC = t => {
                this.dlC = t
            }, this.e0C = () => {
                this.GetItem(12)
                    ?.SetUIActive(!0)
            }, this.wlC = () => {
                const e = this.uU1;
                var t = this.ConfigData.GetFetterConfigIsOpen(e);
                ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanSetPlanStatus([e], !
                        t)
                    .then(t => {
                        t && (t = this.ConfigData.GetFetterConfigIsOpen(e), e === this.uU1) && (this.sGu
                            .RefreshByData(this.HgC), this.GetTexture(8)
                            ?.SetUIActive(!t), this.HMC(t, !1), this.FetterUseBtn.SetLocalTextNew(t ?
                                "PhantomProject_ClosePlan_Title" : "PhantomProject_StartPlan_Title"),
                            t = t ? "PhantomProject_StartPlan_Des_1" : "PhantomProject_ClosePlan_Des_1",
                            ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId(t))
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UITexture],
            [9, UE.UIItem],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem],
            [12, UE.UIItem],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.flC],
            [3, this.TlC],
            [4, this.RlC],
            [13, this.ClC],
            [5, this.ElC]
        ]
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomConfigManagerDataUpdate, this.t0C)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomConfigManagerDataUpdate, this.t0C)
    }
    async OnBeforeStartAsync() {
        this.ConfigData = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData(), this.ConfigData
            .CheckHasInited() || await ControllerHolder_1.ControllerHolder.PhantomBattleController
            .RequestPhBaPlanUsePlan(), this.FetterUseBtn = new ButtonItem_1.ButtonItem(this.GetItem(14)), this
            .FetterUseBtn.SetFunction(this.wlC)
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(14)), this.sGu =
            new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2)
                .GetOwner(), this.PGu, !0), this.aGu = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(10), this.xGu);
        var t = this.ConfigData.DownFiveStarSwitch ? 1 : 0;
        this.GetExtendToggle(0)
            ?.SetToggleState(t), this.InitElementList(), this.RefreshNormalState(!0)
    }
    OnBeforeShow() {
        this.HgC.length = 0;
        var t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList(),
            e = new Map;
        for (const r of t) {
            var i = e.get(r.GetFetterGroupConfig()
                .Id) ?? 0;
            e.set(r.GetFetterGroupConfig()
                .Id, i + 1)
        }
        for (const o of this.clC) {
            var s = {
                FetterId: o,
                Count: e.get(o) ?? 0
            };
            this.HgC.push(s)
        }
        this.sGu.RefreshByData(this.HgC, void 0, void 0, !0)
    }
    InitElementList() {
        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterGroupList();
        const i = new Map;
        for (const e of t) this.clC.push(e.Id), i.set(e.Id, e);
        this.clC.sort((t, e) => i.get(e)
            .SortId - i.get(t)
            .SortId), 0 < this.clC.length && (this.uU1 = this.clC[0])
    }
    RefreshNormalState(t = !1) {
        var e;
        this.uU1 < 0 || (this.GetItem(12)
            ?.SetUIActive(!0), e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this
                .uU1), this.SetTextureByPath(e.FetterElementPath, this.GetTexture(6)), e = PublicUtil_1
            .PublicUtil.GetConfigTextByKey(e.FetterGroupName), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(7), "PhantomProject_PlanName", e), e = this.GetDetailDataList(), this.aGu
            .RefreshByData(e, void 0, !0), e = this.ConfigData.GetFetterConfigIsOpen(this.uU1), this
            .GetTexture(8)
            ?.SetUIActive(!e), this.HMC(e, t), this.FetterUseBtn.SetLocalTextNew(e ?
                "PhantomProject_ClosePlan_Title" : "PhantomProject_StartPlan_Title"))
    }
    GetDetailDataList(t = !1) {
        if (this.ulC.has(this.uU1) && !t) return this.ulC.get(this.uU1);
        var e, i = [],
            t = ModelManager_1.ModelManager.PhantomBattleModel.GetFetterGroupMonsterIdArray(this.uU1),
            s = new Set,
            r = new Map,
            o = new Map;
        for (const l of t) {
            var n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(l)[0],
                h = n.Rarity,
                h = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(h)
                .Cost;
            s.add(h), r.set(h, 0), o.has(h) || o.set(h, n.ItemId)
        }
        for (const _ of ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList()) _
            .GetFetterGroupConfig()
            .Id === this.uU1 && (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(_
                    .GetUniqueId())
                .GetCost(), r.set(e, (r.get(e) ?? 0) + 1));
        t = Array.from(s);
        t.sort((t, e) => e - t);
        for (const g of t) {
            var a = {
                FetterId: this.uU1,
                Cost: g,
                Count: r.get(g) ?? 0,
                ItemId: o.get(g),
                IsEdit: !1
            };
            i.push(a)
        }
        return this.ulC.set(this.uU1, i), i
    }
    HMC(t, e) {
        t ? (this.LevelSequence.IsPlayingSequence("Off") && this.LevelSequence.StopSequenceByKey("Off", !1, !0),
            e ? (this.GetItem(9)
                ?.SetUIActive(!1), this.GetItem(15)
                ?.SetUIActive(!0)) : this.jTp !== t && (this.GetItem(15)
                ?.SetUIActive(!1), this.LevelSequence.PlayOrReplaySequenceByName("Press"))) : (this
            .LevelSequence.IsPlayingSequence("Press") && this.LevelSequence.StopSequenceByKey("Press", !1, !
                0), e ? (this.GetItem(9)
                .SetUIActive(!1), this.GetItem(15)
                ?.SetUIActive(!1)) : this.jTp !== t && (this.GetItem(15)
                ?.SetUIActive(!1), this.LevelSequence.PlayOrReplaySequenceByName("Off"))), this.jTp = t
    }
    glC() {
        ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanSetFiveStarSwitch()
            .then(t => {
                t && (t = this.ConfigData.DownFiveStarSwitch ? 1 : 0, this.GetExtendToggle(0)
                    ?.SetToggleState(t))
            })
    }
}
exports.PhantomManageConfigNewView = PhantomManageConfigNewView;
//# sourceMappingURL=PhantomManagerConfigNewView.js.map
