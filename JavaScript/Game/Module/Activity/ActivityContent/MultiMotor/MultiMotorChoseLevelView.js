"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorChoseLevelView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    InstanceDungeonEntranceController_1 = require("../../../InstanceDungeon/InstanceDungeonEntranceController"),
    InstanceDungeonMatchingCountDown_1 = require("../../../InstanceDungeon/InstanceDungeonMatchingCountDown"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    MultiMotorDefine_1 = require("./MultiMotorDefine"),
    REFRESH_TIME = 500,
    MATCHING_ITEM_OFFSET = -98;
class MultiMotorChoseLevelView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.SUl = void 0, this.$Au = void 0, this.Pth = void 0, this.Wft = 0, this.ebl = void 0, this.u3e = 0, this.j1a = () => {
            var e = new MultiMotorChoseLevelItem;
            return e.OnClickToggleCallBack = this.yjp, e
        }, this.WhC = () => {
            return new MultiMotorLevelDifficultyItem
        }, this.YDo = () => {
            var e, t;
            this.Wft <= 0 || (t = ModelManager_1.ModelManager.MultiMotorModel.ActivityData) && (e = t.LevelDataMap.get(this.Wft)) && (t = {
                ActivityData: t,
                SelectLevelData: e
            }, UiManager_1.UiManager.OpenView("MultiMotorRewardView", t))
        }, this.tNm = () => {
            var e = this.NUe;
            e && (ModelManager_1.ModelManager.GameModeModel.IsMulti ? (ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !0, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !1, ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SetMatchingId(e), InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.TeamChallengeRequest(e, !0)) : (ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.StartMatchRequest(e), this.Pth.BindOnStopTimer(() => 1 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState())))
        }, this.Jvt = () => {
            this.CloseMe(), ModelManager_1.ModelManager.RhythmShipModel.GetIsInRhythmShipLevel() && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        }, this.yjp = (e, t) => {
            this.Wft = e, t !== this.ebl && 2 !== this.ebl?.ToggleState && this.ebl?.SetToggleState(0), this.ebl = t, this.iHd()
        }, this.$Ye = () => {
            switch (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState()) {
                case 2:
                    this.Pth?.PlayAnimation("Finish"), UiManager_1.UiManager.OpenView("OnlineInstanceMatchTips");
                    break;
                case 0:
                    this.Pth?.PlayAnimation("Close");
                    break;
                case 1:
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("MatchingOtherCancel"), this.Pth?.PlayAnimation("Start"), this.Fli(!0), this.Vli();
                    break;
                case 4:
                    this.Fli(!1), ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !0, UiManager_1.UiManager.IsViewOpen("InstanceDungeonMonsterPreView") && UiManager_1.UiManager.CloseView("InstanceDungeonMonsterPreView"), ControllerHolder_1.ControllerHolder.EditBattleTeamController.PlayerOpenEditBattleTeamView(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingId(), !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterTeam)
            }
        }, this.YYe = () => {
            this.Fli(!0), this.Pth?.PlayAnimation("Start"), this.Pth?.BindOnStopTimer(() => 1 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState()), this.Vli()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIHorizontalLayout],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UISprite],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UIItem],
            [21, UE.UIButtonComponent],
            [22, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.YDo],
            [21, this.tNm]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchingChange, this.$Ye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchingBegin, this.YYe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchingChange, this.$Ye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchingBegin, this.YYe)
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.lqe.SetCloseCallBack(this.Jvt), this.Pth = new InstanceDungeonMatchingCountDown_1.InstanceDungeonMatchingCountDown, await this.Pth.CreateByResourceIdAsync("UiItem_OnlineApplyUILayer_Prefab", this.GetItem(2)), this.Pth.GetOriginalItem()?.SetAnchorOffsetY(MATCHING_ITEM_OFFSET), this.Pth.SetUiActive(!1), this.SUl = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.j1a), this.$Au = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(14), this.WhC)
    }
    OnStart() {
        this.Sjp(), this.Zke(), this.sSt()
    }
    OnBeforeShow() {
        0 === ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState() && (this.Pth?.PlayAnimation("Close"), this.Pth?.SetUiActive(!1))
    }
    OnAfterShow() {
        this.Pth.BindOnClickBtnCancelMatching(() => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.CancelMatchRequest()
        }), this.Pth.BindOnAfterCloseAnimation(e => {
            "Close" === e && this.Fli(!1)
        }), 1 === ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState() && (this.Fli(!0), this.Pth?.PlayAnimation("Start"), this.Pth.StartTimer())
    }
    Sjp() {
        this.SUl?.RefreshByData(ModelManager_1.ModelManager.MultiMotorModel.GetCurrentOpenActivityAllLevel(), () => {
            this.SUl?.GetScrollItemByIndex(0)?.SelectToggle()
        })
    }
    Zke() {}
    OnTick(e) {
        this.u3e > REFRESH_TIME && (this.sSt(), this.u3e = 0), this.u3e += e
    }
    sSt() {
        var e, t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
        t && (e = t.CheckIfInLimitTime(), this.GetText(7).SetUIActive(e), e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(t.EndRewardTime, "{0}"), this.GetText(7).SetText(e ?? ""))
    }
    iHd() {
        if (!(this.Wft <= 0)) {
            var t = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(this.Wft);
            if (t) {
                ModelManager_1.ModelManager.MultiMotorModel.GetLevelUnLock(this.Wft) ? (this.Euo(!1), this.SetTextureByPath(t.LevelTexture, this.GetTexture(10)), this.Mjp()) : (this.Euo(!0), this.hfa(!1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name);
                var i = [];
                for (let e = 0; e < t.Difficulty; e++) i.push(!0);
                this.$Au?.RefreshByData(i)
            }
        }
    }
    Euo(e) {
        this.GetTexture(10).SetUIActive(!e), this.GetItem(11).SetUIActive(e)
    }
    Mjp() {
        var e, t = ModelManager_1.ModelManager.MultiMotorModel.ActivityData;
        t && ((t = t.LevelDataMap.get(this.Wft)) ? (this.GetItem(16).SetUIActive(0 < t.BestRanking), 0 < t.BestRanking && (e = MultiMotorDefine_1.multiMotorRankSprite[t.BestRanking], e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), this.SetSpriteByPath(e, this.GetSprite(17), !1)), this.GetItem(18).SetUIActive(0 !== t.BestRecordTime), e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(t.BestRecordTime * TimeUtil_1.TimeUtil.Millisecond), this.GetText(19)?.SetText(e)) : this.hfa(!1))
    }
    hfa(e) {
        this.GetItem(16).SetUIActive(e), this.GetItem(18).SetUIActive(e), this.GetItem(20).SetUIActive(!e)
    }
    get NUe() {
        return ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(this.Wft)?.InstId ?? 0
    }
    Fli(e) {
        this.GetItem(22).SetUIActive(e), this.GetButton(21).RootUIComp.SetUIActive(!e)
    }
    Vli() {
        this.Pth.SetMatchingTime(0), this.Pth.StartTimer()
    }
}
exports.MultiMotorChoseLevelView = MultiMotorChoseLevelView;
class MultiMotorChoseLevelItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickToggleCallBack = void 0, this.yq = 0, this.kqe = () => {
            this.OnClickToggleCallBack?.(this.yq, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        this.yq = e;
        e = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(this.yq);
        e && (this.SetTextureByPath(e.LevelTitleTexture, this.GetTexture(1)), this.SetSpriteByPath(e.LevelRomanSprite, this.GetSprite(2), !1))
    }
    SelectToggle() {
        this.GetExtendToggle(0).SetToggleState(1, !0)
    }
}
class MultiMotorLevelDifficultyItem extends GridProxyAbstract_1.GridProxyAbstract {
    Refresh(e, t, i) {}
}
//# sourceMappingURL=MultiMotorChoseLevelView.js.map