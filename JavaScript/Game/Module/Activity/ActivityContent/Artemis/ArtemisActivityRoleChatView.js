"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisActivityRoleChatView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ArtemisActivityController_1 = require("./ArtemisActivityController"),
    ArtemisDaysItem_1 = require("./ArtemisDaysItem"),
    ArtemisDialogueBoxPanel_1 = require("./ArtemisDialogueBoxPanel");
class ArtemisActivityRoleChatView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ArtemisData = void 0, this.lqe = void 0, this.oef = void 0, this.nef = void 0,
            this.bIf = !1, this.sef = () => {
                this.aef(ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex), this.hef()
            }, this.AIf = (i, e) => {
                "Dele_M" === e && UiLayer_1.UiLayer.SetShowMaskLayer("ArtemisActivityRoleChatView", !1)
            }, this.lef = () => {
                var i = new ArtemisDaysItem_1.ArtemisDaysItem;
                return i.SetClickCallback(this._ef), i
            }, this.uef = () => {
                this.hef()
            }, this._ef = i => {
                this.olf(i) && (ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex !== i && (
                    ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex = i, this.aef(
                        i), this.Fkf(i + 1)), this.hef())
            }, this.rVf = () => {
                var i = ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex,
                    i = {
                        GamePlayId: (ConfigManager_1.ConfigManager.ArtemisActivityConfig
                                ?.GetArtemisByActivityIdAndDay(this.ArtemisData.GetCacheActivityId, i))
                            .QteId,
                        Index: i,
                        CallBack: this.wIf
                    };
                UiManager_1.UiManager.OpenView("ArtemisQteView", i, () => {
                    UiManager_1.UiManager.CloseView("ArtemisActivityCertificationView")
                })
            }, this.wIf = () => {
                var i = {
                    CallBack: this.ZWf,
                    IsPlayFixedDone: !0
                };
                UiManager_1.UiManager.OpenView("ArtemisActivityCertificationView", i)
            }, this.ZWf = () => {
                var i = ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex,
                    e = this.oef?.GetScrollItemByIndex(i);
                e && e?.LoadMaterial(!1), ArtemisActivityController_1.ArtemisActivityController
                    .RequestArtemisStatus(this.ArtemisData, i + 1, i => {
                        this.bIf = !1, i && this.CloseMe()
                    })
            }, this.v6e = () => {
                this.PlaySequence("Fix_Done"), this.nef?.PlayFixDoneSequence(), UiLayer_1.UiLayer
                    .SetShowMaskLayer("ArtemisActivityRoleChatView", !0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIArtText],
            [2, UE.UIArtText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIText]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnArtemisStateRefresh, this.sef), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnCloseRewardView, this.v6e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnArtemisStateRefresh, this.sef),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseRewardView, this.v6e)
    }
    async OnBeforeStartAsync() {
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf);
        var i = this.OpenParam,
            i = (ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex = i.DefaultIndex, this
                .ArtemisData = i.Data, this.zDn(), this.cef(), this.GetText(7)
                ?.ShowTextNew("Activity_ArtemisChatRewardTips"), await super.OnBeforeStartAsync(), this.nef =
                new ArtemisDialogueBoxPanel_1.ArtemisDialogueBoxPanel, this.GetItem(5)
                .GetOwner());
        await this.nef.CreateThenShowByActorAsync(i)
    }
    OnBeforeShow() {
        this.uef(), this.aef(ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex), this.Fkf(
            ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex + 1)
    }
    OnBeforeDestroy() {
        this.RootActor?.OnSequencePlayEvent.Unbind()
    }
    zDn() {
        this.GetItem(0) && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe
            .SetCloseCallBack(() => {
                this.CloseMe()
            }), this.lqe.SetTitle(this.ArtemisData.GetTitle()))
    }
    cef() {
        var i;
        this.oef || (i = this.GetScrollViewWithScrollbar(3)) && (this.oef = new GenericScrollViewNew_1
            .GenericScrollViewNew(i, this.lef))
    }
    hef() {
        var i = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisGroupByActivityId(this
            .ArtemisData.GetCacheActivityId);
        if (i && i.length && this.oef) {
            var e = [];
            for (const r of i) {
                var t = {
                    Index: r.OpenDay,
                    State: this.ArtemisData?.GetArtemisStatus(r.OpenDay)
                };
                e.push(t)
            }
            this.oef?.RefreshByData(e, () => {
                var i = this.oef?.GetItemByIndex(ArtemisActivityController_1.ArtemisActivityController
                    .CurrentDayIndex);
                i && this.oef?.LateScrollTo(i)
            })
        }
    }
    Fkf(i) {
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_ChatBallBg_" + i);
        this.TrySetTextureByPath(i, this.GetTexture(6))
    }
    olf(i) {
        if (0 !== this.ArtemisData?.GetArtemisStatus(i)) return !0;
        var e = this.ArtemisData?.GetUnlockIndex;
        if (this.ArtemisData?.GetRewardedIndex < i && i < e) {
            const t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Activity_ArtemisChatLockedTips_1");
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(t)
        } else {
            const t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Activity_ArtemisChatLockedTips_2");
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(t)
        }
        return !1
    }
    aef(i) {
        this.oef?.SelectGridProxy(i), this.mef(i), this.TAf()
    }
    mef(i) {
        if (!(i < 0)) switch (this.Xaf(), this.ArtemisData?.GetArtemisStatus(i)) {
            case 1:
                this.nef?.SetShowRewardItems(!1), this.nef?.ScrollToTop(!0), this.fef(!0, !0, this
                    .ArtemisData?.GetCacheActivityId, i), this.bIf || (this.bIf = !0, e =
                    CommonParamById_1.configCommonParamById.GetIntConfig("ArtemisWaitFixedTime") ?? 1,
                    UiManager_1.UiManager.IsViewOpen("ArtemisActivityCertificationView")) || (UiLayer_1
                    .UiLayer.SetShowMaskLayer("ArtemisActivityRoleChatView", !0), TimerSystem_1
                    .GameplayTimerSystem.Delay(() => {
                        UiLayer_1.UiLayer.SetShowMaskLayer("ArtemisActivityRoleChatView", !1);
                        var i = {
                            CallBack: this.rVf,
                            IsPlayFixedDone: !1
                        };
                        UiManager_1.UiManager.OpenView("ArtemisActivityCertificationView", i)
                    }, 1e3 * e));
                break;
            case 2:
                this.nef?.SetShowRewardItems(!0);
                var e = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisByActivityIdAndDay(
                        this.ArtemisData?.GetCacheActivityId, i),
                    e = this.GetRewardItem(e.DropId);
                this.nef?.SetRewardItems(e, !0), this.nef?.ScrollToTop(!1), this.fef(!1, !1, this
                    .ArtemisData?.GetCacheActivityId, i)
        }
    }
    Xaf() {
        this.GetArtText(1)
            ?.SetText("0" + (ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex + 1));
        var i = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisGroupByActivityId(this
            .ArtemisData.GetCacheActivityId);
        this.GetArtText(2)
            ?.SetText("/0" + i?.length)
    }
    GetRewardItem(i) {
        var e = [];
        if (i && 0 !== i) {
            i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(i)
                ?.DropPreview;
            if (i)
                for (var [t, r] of i) {
                    t = [{
                        IncId: 0,
                        ItemId: t
                    }, r];
                    e.push(t)
                }
        }
        return e
    }
    gef(i) {
        this.GetItem(5)
            ?.SetUIActive(i)
    }
    fef(i, e, t, r) {
        this.gef(!0);
        t = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisByActivityIdAndDay(t, r);
        this.nef?.ShowDialogue(t ? t.ChatIds : [], i, e)
    }
    TAf() {
        var i = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisByActivityIdAndDay(this
            .ArtemisData.GetCacheActivityId, ArtemisActivityController_1.ArtemisActivityController
            .CurrentDayIndex);
        if (i) {
            var e = this.ArtemisData.GetCacheActivityId,
                t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .FirstUnlockArtemisDayMap) ?? new Map;
            if (t.has(e))
                if ((t.get(e) ?? 0) >= i.Id) return;
            t.set(e, i.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .FirstUnlockArtemisDayMap, t);
            e = new LogReportDefine_1.ArtemisLevelUnlockLogEvent;
            e.i_id = i.Id, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
        }
    }
}
exports.ArtemisActivityRoleChatView = ArtemisActivityRoleChatView;
//# sourceMappingURL=ArtemisActivityRoleChatView.js.map
