"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdventureTargetView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    AdventureGuideController_1 = require("../AdventureGuideController"),
    AdventureTargetItem_1 = require("./AdventureTargetItem"),
    AdventureTargetRewardItem_1 = require("./AdventureTargetRewardItem"),
    REWARD_RECEIVED = "ChapterRewardGet",
    NOT_FINISH_TIP = "NotFinishedTip",
    GET_REWARD = "GetReward",
    FRONT_ADD_FRAME = .01;
class AdventureTargetView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.H3e = void 0, this.n6e = 0, this.s6e = void 0, this.a6e = void 0, this.h6e =
            void 0, this.l6e = 0, this._6e = !1, this.SPe = void 0, this.JVe = !1, this.YVe = () => {
                var e = new AdventureTargetRewardItem_1.AdventureTargetRewardItem;
                return e.BindOnExtendToggleClicked(this.u6e), e.BindOnCanExecuteChange(this.c6e), e
            }, this.u6e = e => {
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.Data[0].ItemId)
            }, this.c6e = () => !1, this.m6e = () => {
                var e = new AdventureTargetItem_1.AdventureTargetItem;
                return e.SetClickGetButtonCb(this.k8u), e
            }, this.k8u = e => {
                var t;
                this.JVe || (this.JVe = !0, t = ModelManager_1.ModelManager.AdventureGuideModel.GetChapterTasks(
                        this.n6e)
                    ?.filter(e => e.Status === Protocol_1.Aki.Protocol.Aks.a3_)
                    .map(e => e.AdventureTaskBase.Id) ?? [], ControllerHolder_1.ControllerHolder
                    .AdventureGuideController.RequestMultiForAdventureReward(t)
                    .finally(() => {
                        this.JVe = !1
                    }))
            }, this.Kmm = () => {
                if (ConfigManager_1.ConfigManager.AdventureModuleConfig.GetChapterAdventureConfig(this.n6e)) {
                    var e = ModelManager_1.ModelManager.AdventureGuideModel.GetRewardChaptersList();
                    for (const t of this.H3e?.GetLayoutItemList() ?? []) t.SetReceivedFlagVisible(e.includes(
                        this.n6e))
                }
            }, this.d6e = () => {
                var e;
                1 < this.n6e && (this.h6e?.SetFillAmount(0), e = this.n6e - 1, this
                        .SetAdventureTargetInfoByChapter(e, ModelManager_1.ModelManager.AdventureGuideModel
                            .GetUnLockChaptersList()
                            .includes(e))), this.SPe?.StopCurrentSequence(!1, !0), this.SPe
                    ?.PlayLevelSequenceByName("Switch")
            }, this.C6e = () => {
                var e;
                this.n6e < ConfigManager_1.ConfigManager.AdventureModuleConfig.GetMaxChapter() && (this.h6e
                        ?.SetFillAmount(0), e = this.n6e + 1, this.SetAdventureTargetInfoByChapter(e,
                            ModelManager_1.ModelManager.AdventureGuideModel.GetUnLockChaptersList()
                            .includes(e))), this.SPe?.StopCurrentSequence(!1, !0), this.SPe
                    ?.PlayLevelSequenceByName("Switch")
            }, this.g6e = () => {
                var e, t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetChapterAdventureConfig(this
                    .n6e);
                t && (e = ModelManager_1.ModelManager.AdventureGuideModel.GetChapterReceivedCount(this.n6e), t
                    .RewardUnlockCount <= e ? (ControllerHolder_1.ControllerHolder.AdventureGuideController
                        .RequestForChapterReward(this.n6e), this.s6e.SetSelfInteractive(!1)) : (t =
                        ConfigManager_1.ConfigManager.TextConfig.GetTextById(NOT_FINISH_TIP),
                        ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(t)))
            }, this.f6e = e => {
                this.n6e === e && (this.SetAdventureTargetInfoByChapter(e, !1), this.GetItem(9)
                    .SetUIActive(!1), this.C6e(), this.Kmm())
            }, this.p6e = e => {
                let t = !1;
                for (const i of e)
                    if (ModelManager_1.ModelManager.AdventureGuideModel.IsTaskOfChapter(i, this.n6e)) {
                        t = !0;
                        break
                    } t && (e = ModelManager_1.ModelManager.AdventureGuideModel.GetChapterTasks(this.n6e), this
                    .SetAdventureTargetInfoByChapter(this.n6e, !1), e = ModelManager_1.ModelManager
                    .AdventureGuideModel.SortChapterTasks(this.n6e), this.a6e?.RefreshByData(e))
            }, this.v6e = () => {
                this._6e = !1
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UILayoutBase],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIScrollViewWithScrollbarComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIText],
            [19, UE.UIText],
            [20, UE.UIText],
            [21, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.g6e],
            [3, this.d6e],
            [4, this.C6e]
        ]
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AdventureTaskStateChange, this.p6e),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChapterRewardReceived, this.f6e),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCloseRewardView, this.v6e)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdventureTaskStateChange, this.p6e),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChapterRewardReceived, this.f6e),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseRewardView, this.v6e)
    }
    OnTickUiTabViewBase(e) {
        var t;
        this._6e || (t = this.h6e.fillAmount) < this.l6e && (t = Math.min(t + FRONT_ADD_FRAME, this.l6e), this
            .h6e.SetFillAmount(t))
    }
    OnStart() {
        this.GetText(1)
            .SetUIActive(!1), this.h6e = this.GetSprite(8), this.GetItem(14)
            .SetUIActive(!0), this.s6e = this.GetButton(0), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1), this.H3e = new GenericLayout_1.GenericLayout(this.GetLayoutBase(7), this.YVe),
            this.a6e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(12), this
                .m6e), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.H3e = void 0, this.a6e = void 0, this.SPe?.Clear(), this.SPe = void 0
    }
    M6e(e) {
        var t = this.GetButton(3),
            i = this.GetButton(4);
        t?.SetSelfInteractive(!0), i?.SetSelfInteractive(!0), 1 === e && t?.SetSelfInteractive(!1), e ===
            ConfigManager_1.ConfigManager.AdventureModuleConfig.GetMaxChapter() && i?.SetSelfInteractive(!1)
    }
    OnBeforeShow() {
        this.h6e.SetFillAmount(0);
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetUnLockChaptersList();
        let t = 1;
        var i = ModelManager_1.ModelManager.AdventureGuideModel.GetRewardChaptersList();
        let r = 1,
            s = !1,
            n = 1,
            a = !1,
            o = 1,
            h = !1;
        for (; t <= e.length; t++) {
            var _, l = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetChapterAdventureConfig(t);
            l && (_ = ModelManager_1.ModelManager.AdventureGuideModel.GetChapterReceivedCount(t), l = l
                .RewardUnlockCount, !i.includes(t) && l <= _ && r <= t && (r = t, s = !0), ModelManager_1
                .ModelManager.AdventureGuideModel.HaveChapterTasksFinish(t) && n <= t && (n = t, a = !0),
                ModelManager_1.ModelManager.AdventureGuideModel.HaveChapterTasksUnFinish(t)) && o <= t && (
                o = t, h = !0)
        }
        var g = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetMaxChapter();
        s ? t = r : a ? t = n : h && (t = o), this.SetAdventureTargetInfoByChapter(Math.min(t, g)), this.SPe
            ?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Start"), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.AdventureHelpBtn, 0)
    }
    SetAdventureTargetInfoByChapter(e, t = !0) {
        this.n6e = e, this.SetChapterInfo(e), t && (t = ModelManager_1.ModelManager.AdventureGuideModel
            .SortChapterTasks(e), this.E6e(t)), this.M6e(e), this.S6e(e)
    }
    SetChapterInfo(e) {
        var t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetChapterAdventureConfig(e),
            i = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetDropShowInfo(t.DropIds),
            r = new Array,
            s = ModelManager_1.ModelManager.AdventureGuideModel.GetRewardChaptersList(),
            n = ModelManager_1.ModelManager.AdventureGuideModel.GetUnLockChaptersList(),
            a = this.GetItem(11),
            o = this.GetScrollViewWithScrollbar(12)
            .GetRootComponent(),
            h = this.GetItem(13),
            _ = this.GetText(10);
        for (const d of i.keys()) {
            var l = [{
                IncId: 0,
                ItemId: d
            }, i.get(d)];
            r.push(l)
        }
        this.H3e.RefreshByData(r, this.Kmm);
        var g = ModelManager_1.ModelManager.AdventureGuideModel.GetChapterReceivedCount(e),
            v = t.RewardUnlockCount;
        this.s6e?.RootUIComp.SetUIActive(n.includes(e)), this.s6e.SetSelfInteractive(v <= g && !s.includes(e)),
            n.includes(e) ? (s.includes(e) ? LguiUtil_1.LguiUtil.SetLocalText(_, REWARD_RECEIVED) : v <= g ?
                LguiUtil_1.LguiUtil.SetLocalText(_, GET_REWARD) : LguiUtil_1.LguiUtil.SetLocalText(_,
                    AdventureGuideController_1.DOING), a.SetUIActive(!0), o.SetUIActive(!0), h.SetUIActive(!1)
                ) : (o.SetUIActive(!1), h.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16),
                "Adventure_Taget_UnlockTips", e - 1, t?.LevelUnlockCount))
    }
    E6e(e) {
        this.a6e?.RefreshByData(e, void 0, !0)
    }
    S6e(e) {
        var t, i, r, s = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetChapterAdventureConfig(e);
        s && (r = e >= ConfigManager_1.ConfigManager.AdventureModuleConfig.GetMaxChapter(), t = ModelManager_1
            .ModelManager.AdventureGuideModel.GetChapterReceivedCount(e), i = s.RewardUnlockCount, r ? (this
                .GetText(6)
                .SetText(t.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21),
                    "Wandering_Log_Prograss", s.LevelUnlockCount), this.l6e = Math.min(1, t / i), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(19), "Adventure_Taget_LastLevel")) : (r =
                ConfigManager_1.ConfigManager.AdventureModuleConfig.GetChapterAdventureConfig(e + 1)
                .LevelUnlockCount, this.GetText(6)
                .SetText(t.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21),
                    "Wandering_Log_Prograss", r), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19), t <
                    r ? "Adventure_Taget_NextLevelLock" : "Adventure_Taget_NextLevelUnlock", e + 1), this
                .l6e = Math.min(1, t / r)), s = ModelManager_1.ModelManager.AdventureGuideModel
            .GetUnLockChaptersList()
            .includes(e), this.GetText(19)
            .SetUIActive(s), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15),
                "Adventure_Taget_State_Number", e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20),
                "Adventure_Taget_RewardUnlock", Math.min(t, i), i), this.GetItem(9)
            .SetUIActive(i <= t && !ModelManager_1.ModelManager.AdventureGuideModel.GetRewardChaptersList()
                .includes(e)))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t = Number(e[0]),
            t = this.H3e.GetGridByDisplayIndex(t);
        if (t) return [t, t];
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
}
exports.AdventureTargetView = AdventureTargetView;
//# sourceMappingURL=AdventureTargetView.js.map
