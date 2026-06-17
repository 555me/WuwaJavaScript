"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChatPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    InputManager_1 = require("../../../../Ui/Input/InputManager"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ChatDefine_1 = require("../../../Chat/ChatDefine"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    DynScrollView_1 = require("../../../Util/ScrollView/DynScrollView"),
    BattleSkillLeftRouletteItem_1 = require("../BattleSkillLeftRouletteItem"),
    ChatRowItem_1 = require("../ChatRowItem"),
    CommonKeyItem_1 = require("../KeyItem/CommonKeyItem"),
    BattleChildViewPanel_1 = require("./BattleChildViewPanel");
class ChatPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.rze = void 0, this.nze = 0, this.sze = void 0, this.aze = !1, this.hze =
            void 0, this.Mah = void 0, this.SPe = void 0, this.SOd = void 0, this.MOd = void 0, this.gwg = [],
            this.NPn = (e, t, i) => {
                return new ChatRowItem_1.ChatRowDynamicItem
            }, this.FGn = e => {
                2 === this.GetOperationType() && (this.gze(), this.pwg(e))
            }, this.XBo = () => {
                this.dze()
            }, this.Eze = () => {
                Info_1.Info.IsInTouch() || (this.Sze(), this.yze())
            }, this.RZe = e => {
                this.Sah()
            }, this.FBf = e => {
                this.Sah()
            }, this.Ize = () => {
                UiManager_1.UiManager.IsViewShow("ChatView") || UiManager_1.UiManager.OpenView("ChatView")
            }, this.bMe = (e, t) => {
                if (e === InputMappingsDefine_1.actionMappings.环境特性) {
                    if (InputManager_1.InputManager.IsAllowOpenViewByShortcutKey() && 0 === t) switch (
                        ModelManager_1.ModelManager.BattleUiModel?.EnvironmentKeyData
                        ?.GetCurEnvironmentalKey() ?? 0) {
                        case 1:
                            this.Tze();
                            break;
                        case 2:
                            this.Lze();
                            break;
                        case 3:
                            this.mXn();
                            break;
                        case 4:
                            this.Dze();
                            break;
                        case 5:
                            this.bZa();
                            break;
                        case 6:
                            this.TG_();
                            break;
                        case 8:
                            this.yJ1();
                            break;
                        case 7:
                            this.Hw1();
                            break;
                        case 9:
                            this.Qpu()
                    }
                } else e === InputMappingsDefine_1.actionMappings.组合主键 && this.Rze(t)
            }, this.vwg = () => {
                !(this.gwg.length <= 0) && ModelManager_1.ModelManager.ChatModel.HasOfflineMassage() ? (this
                    .uze(), this.DelayScroll(ChatDefine_1.CHAT_SCROLL_DELAY)) : this.ywg(!1)
            }, this.pwg = e => {
                this.gwg.length <= 0 ? this.ywg(!1) : (this.DelayScroll(ChatDefine_1.CHAT_SCROLL_DELAY), e && !
                    ModelManager_1.ModelManager.ChatModel.HasOfflineMassage() || this.uze())
            }, this.Uze = () => {
                this.gwg.length <= 0 || this.SOd?.ScrollToItemIndex(this.gwg.length - 1)
            }, this.Aze = () => {
                this.SPe?.StopCurrentSequence(), this.SPe?.PlaySequencePurely("Close")
            }
    }
    OnRegisterComponent() {
        var e = this.GetOperationType();
        2 === e ? (this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIDynScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Ize]
        ]) : 1 === e && (this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Ize]
        ])
    }
    InitializeTemp() {
        this.nze = CommonParamById_1.configCommonParamById.GetIntConfig("ChatViewTimeDown");
        var e = this.GetOperationType();
        2 === e && (this.gze(), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(3))),
            1 === e && (RedDotController_1.RedDotController.BindRedDot("ChatView", this.GetItem(1)), this.SPe =
                new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(2))), this.SPe
            ?.BindSequenceCloseEvent(e => {
                "Close" === e && this.ywg(!1)
            })
    }
    async InitializeAsync() {
        var e;
        await super.InitializeAsync(), Info_1.Info.IsInTouch() || (this.MOd = new ChatRowItem_1
            .ChatRowDynamicItemSize, this.SOd = new DynScrollView_1.DynamicScrollView(this
                .GetUIDynScrollViewComponent(1), this.GetItem(11), this.MOd, this.NPn), await this.SOd
            .Init(), e = this.GetItem(8), this.hze = new CommonKeyItem_1.CommonKeyItem, await this.hze
            .CreateThenShowByActorAsync(e.GetOwner()), await this.yah())
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshChatRedDot)
    }
    Reset() {
        super.Reset(), this.xze(), this.wze(), 1 === this.GetOperationType() && RedDotController_1
            .RedDotController.UnBindRedDot("ChatView")
    }
    OnAfterDestroy() {
        super.OnAfterDestroy(), ModelManager_1.ModelManager.BattleUiModel.ChatScrollViewVisible = !1
    }
    async yah() {
        var e = this.GetItem(10)
            ?.GetOwner();
        e && (this.Mah = new BattleSkillLeftRouletteItem_1.BattleSkillLeftRouletteItem, await this.Mah
            .CreateThenShowByActorAsync(e))
    }
    OnShowBattleChildViewPanel() {
        var e;
        2 === Info_1.Info.OperationType && (this.gze(), this.vwg(), (e = ModelManager_1.ModelManager
                .BattleUiModel.EnvironmentKeyData)
            .SetEnvironmentKeyVisible(2, this.Bze()), e.SetEnvironmentKeyVisible(4, this.bze()), e
            .SetEnvironmentKeyVisible(7, this.QW1()), e.SetEnvironmentKeyVisible(9, this.Kpu()), this.hze
            ?.RefreshAction(InputMappingsDefine_1.actionMappings.功能菜单), this.yze(), this.dze(), this.SPe
            ?.StopCurrentSequence(), this.SPe?.PlaySequencePurely("Start"))
    }
    dze() {
        var e = Info_1.Info.IsInGamepad();
        this.GetItem(5)
            ?.SetUIActive(e), this.Sze(), this.Sah()
    }
    Sze() {
        var e = Info_1.Info.IsInGamepad(),
            t = ModelManager_1.ModelManager.BattleUiModel?.EnvironmentKeyData?.GetCurEnvironmentalKey() ?? 0;
        this.GetItem(7)
            ?.SetUIActive(0 !== t && this.aze && e)
    }
    yze() {
        var e = ModelManager_1.ModelManager.BattleUiModel?.EnvironmentKeyData?.GetCurKeyText();
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e)
    }
    Sah() {
        this.Mah?.RefreshVisible()
    }
    AddEvents() {
        2 === this.GetOperationType() && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnRefreshChatRowData, this.FGn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .InputControllerChange, this.XBo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .BattleUiEnvironmentKeyChanged, this.Eze), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.BattleUiPressCombineButtonChanged, this.RZe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.BattleUiPressMotorcycleCombineButtonChanged, this.RZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this
            .FBf), InputDistributeController_1.InputDistributeController.BindActions([InputMappingsDefine_1
                .actionMappings.环境特性, InputMappingsDefine_1.actionMappings.组合主键
            ], this.bMe))
    }
    RemoveEvents() {
        2 === this.GetOperationType() && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnRefreshChatRowData, this.FGn) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnRefreshChatRowData, this.FGn), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.InputControllerChange, this.XBo) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.InputControllerChange, this.XBo), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.BattleUiEnvironmentKeyChanged, this.Eze) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.BattleUiEnvironmentKeyChanged, this.Eze),
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.BattleUiPressCombineButtonChanged, this
                .RZe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .BattleUiPressCombineButtonChanged, this.RZe), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.BattleUiPressMotorcycleCombineButtonChanged, this.RZe) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.BattleUiPressMotorcycleCombineButtonChanged, this
                .RZe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .BattleUiMotorcycleStateChanged, this.FBf) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.BattleUiMotorcycleStateChanged, this.FBf), InputDistributeController_1
            .InputDistributeController.UnBindActions([InputMappingsDefine_1.actionMappings.环境特性,
                InputMappingsDefine_1.actionMappings.组合主键
            ], this.bMe))
    }
    Rze(e) {
        this.aze = 0 === e, this.Sze()
    }
    Bze() {
        return ModelManager_1.ModelManager.TowerModel.CheckInTower()
    }
    bze() {
        return ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() || ModelManager_1.ModelManager
            .WeeklyRogueModel.CheckIsInWeeklyRogue()
    }
    QW1() {
        return ControllerHolder_1.ControllerHolder.MapRogueController.CheckInMapRogueInstance()
    }
    Kpu() {
        return !!ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive()
    }
    Lze() {
        !this.Bze() || UiManager_1.UiManager.IsViewShow("TowerGuideView") || UiManager_1.UiManager.OpenView(
            "TowerGuideView")
    }
    mXn() {
        ControllerHolder_1.ControllerHolder.InstanceDungeonGuideController.StartReplayGuide()
    }
    Dze() {
        var e;
        this.bze() && (e = ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() ?
            "WeeklyRogueInfo" : "RogueInfoView", UiManager_1.UiManager.IsViewShow(e) || ("RogueInfoView" ==
                e ? ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRogueInfoView() :
                UiManager_1.UiManager.OpenView(e)))
    }
    Tze() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiToggleSilentAreaInfoView)
    }
    bZa() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiToggleTowerDefenseInfoView)
    }
    TG_() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiToggleShipTowerBuffInfo)
    }
    yJ1() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiToggleMoraleBuffInfo)
    }
    Hw1() {
        UiManager_1.UiManager.IsViewOpen("RogueBattleSummary") || UiManager_1.UiManager.OpenView(
            "RogueBattleSummary")
    }
    Qpu() {
        ModelManager_1.ModelManager.MoraleModel?.IsInitData && ModelManager_1.ModelManager.MoraleBattleModel
            ?.IsMoraleActive() && UiManager_1.UiManager.OpenView("MoraleAreaSumView")
    }
    gze() {
        this.gwg.length = 0, this.Swg(), this.SOd?.RefreshByData(this.gwg, !0, !0), this.SOd?.BindLateUpdate(
        () => {
                this.SOd?.ScrollToItemIndex(this.gwg.length - 1), this.SOd?.UnBindLateUpdate()
            })
    }
    Swg() {
        for (const n of ModelManager_1.ModelManager.ChatModel.GetChatRowDataList()) {
            if (1 === n.ContentChatRoomType) {
                var e = n.TargetPlayerId;
                if (!e) continue;
                var t = ModelManager_1.ModelManager.FriendModel,
                    i = t.GetFriendById(e);
                if (!i) continue;
                if (t.HasBlockedPlayer(e) || i.GetBlockBySdk()) continue
            }
            this.gwg.push(n)
        }
    }
    DelayScroll(e) {
        this.xze(), 2 === this.GetOperationType() && (this.sze = TimerSystem_1.GameplayTimerSystem.Delay(this
            .Uze, e))
    }
    xze() {
        TimerSystem_1.GameplayTimerSystem.Has(this.sze) && TimerSystem_1.GameplayTimerSystem.Remove(this.sze),
            this.sze = void 0
    }
    wze() {
        TimerSystem_1.GameplayTimerSystem.Has(this.rze) && TimerSystem_1.GameplayTimerSystem.Remove(this.rze),
            this.rze = void 0
    }
    uze() {
        this.wze(), this.GetItem(3)
            ?.bIsUIActive || (this.SPe?.StopCurrentSequence(), this.SPe?.PlaySequencePurely("Start")), this.ywg(
                !0), this.rze = TimerSystem_1.GameplayTimerSystem.Delay(this.Aze, this.nze)
    }
    ywg(e) {
        this.GetItem(3)
            ?.SetUIActive(e), ModelManager_1.ModelManager.BattleUiModel.ChatScrollViewVisible = e
    }
}
exports.ChatPanel = ChatPanel;
//# sourceMappingURL=ChatPanel.js.map
