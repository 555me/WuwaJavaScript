"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeActivityView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityRogueController_1 = require("../../Activity/ActivityContent/RougeActivity/ActivityRogueController"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    PayShopViewData_1 = require("../../PayShop/PayShopData/PayShopViewData"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RogueArchiveInfoData_1 = require("../Define/RogueArchiveInfoData"),
    RoguelikeBossChallengeButtonItem_1 = require("./BossChallenge/RoguelikeBossChallengeButtonItem"),
    RoguelikeActivityNormalInstButton_1 = require("./Item/RoguelikeActivityNormalInstButton"),
    RoguelikeBlackFlowerItem_1 = require("./RoguelikeBlackFlowerItem");
class RoguelikeActivityView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CaptionItem = void 0, this.Fho = void 0, this.Sgl = void 0, this.tC0 = void 0,
            this.iC0 = void 0, this.rC0 = void 0, this.oC0 = void 0, this._4C = [], this.OnBtnShop = () => {
                var e, i;
                2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (i = this.Fho.SeasonData) && 0 !== (i =
                        ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(i.UHn))
                    .ShopId && ((e = new PayShopViewData_1.PayShopViewData)
                        .ShowShopIdList = [i.ShopId], e.PayShopId = i.ShopId, ModelManager_1.ModelManager
                        .RoguelikeModel?.RecordRoguelikeShopRedDot(!0), i = TimeUtil_1.TimeUtil
                        .GetNextDayTimeStamp(), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                            .ELocalStoragePlayerKey.RoguelikeShopNextTimeStamp, i), EventSystem_1.EventSystem
                        .Emit(EventDefine_1.EEventName.RoguelikeDataUpdate), ControllerHolder_1.ControllerHolder
                        .PayShopController.OpenPayShopView(e))
            }, this.OnBtnSkillTreeClick = () => {
                var e;
                2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("Rogue_Function_End_Tip") : (e = this.Fho?.SeasonData) && ControllerHolder_1
                    .ControllerHolder.RoguelikeController.OpenRoguelikeSkillView(e.UHn)
            }, this.OnBtnDoorClick = () => {
                var e;
                2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (e = this.Fho?.SeasonData) && 0 !==
                    ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn)
                    .Achievement && UiManager_1.UiManager.OpenView("RoguelikeAchievementView")
            }, this.OnBtnConfirmClick = () => {
                ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : 2 ===
                    this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("Rogue_Function_End_Tip") : this.nC0() || this.sC0() || ControllerHolder_1
                    .ControllerHolder.RoguelikeController.EnterCurrentRogueEntrance()
            }, this.OnBtnBossChallengeClick = () => {
                ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : 2 ===
                    this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("Rogue_Function_End_Tip") : this.nC0() || this.sC0() || ControllerHolder_1
                    .ControllerHolder.RoguelikeController.OpenRoguelikeAchieveView({
                        Mode: 1
                    })
            }, this.aC0 = () => {
                this.oC0 = void 0
            }, this.hC0 = () => {
                this.rC0 = void 0, this.lC0()
            }, this.RefreshUi = () => {
                var e, i = this.Fho?.SeasonData;
                i && (e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId()
                    ?.WeekTokenMaxCount ?? 1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                        "Roguelike_ActivityMain_ScoreProgress", i.yqs, e)), this.RefreshRemainTime()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIButtonComponent],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.OnBtnSkillTreeClick],
            [3, this.OnBtnDoorClick],
            [6, this.OnBtnShop]
        ]
    }
    async OnBeforeStartAsync() {
        this.Fho = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData(), void 0 === this
            .Fho ? Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 37, "RoguelikeActivityView没有活动数据") : (
                await this.u4C(), ModelManager_1.ModelManager.RoguelikeModel.HasBlackFlowerDrop() ? (this.Sgl =
                    new RoguelikeBlackFlowerItem_1.RoguelikeBlackFlowerItem, await this.Sgl.CreateByActorAsync(
                        this.GetItem(14)
                        .GetOwner()), this.AddChild(this.Sgl)) : this.GetItem(14)
                .SetUIActive(!1), ModelManager_1.ModelManager.RoguelikeModel.HasBossChallengeMode() ? (this
                    .tC0 = new RoguelikeBossChallengeButtonItem_1.RoguelikeChallengeButtonItem, await this.tC0
                    .CreateThenShowByActorAsync(this.GetItem(15)
                        .GetOwner()), this.tC0.SetButtonCallback(this.OnBtnBossChallengeClick), this.pT0()) :
                this.GetItem(15)
                .SetUIActive(!1), this.iC0 = new RoguelikeActivityNormalInstButton_1
                .RoguelikeActivityNormalInstButton, await this.iC0.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner()), this.iC0.SetButtonCallback(this.OnBtnConfirmClick), this.lC0())
    }
    OnStart() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem
            .SetCloseCallBack(() => {
                UiManager_1.UiManager.CloseView(this.Info.Name)
            });
        var e = this.Fho.LocalConfig;
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), e.DescTheme), this.RefreshUi(), 0 < this._4C
            .length && UiManager_1.UiManager.OpenView("RoguelikePhantomNewUnlockView", this._4C),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeArchiveSaved, this.aC0))
    }
    OnBeforeShow() {
        RedDotController_1.RedDotController.BindRedDot("RogueSkillUnlock", this.GetItem(8)), RedDotController_1
            .RedDotController.BindRedDot("RoguelikeAchievement", this.GetItem(9)), RedDotController_1
            .RedDotController.BindRedDot("RoguelikeShop", this.GetItem(10), e => {
                this.GetItem(10)
                    ?.SetUIActive(e)
            })
    }
    OnBeforeHide() {
        RedDotController_1.RedDotController.UnBindRedDot("RogueSkillUnlock"), RedDotController_1
            .RedDotController.UnBindRedDot("RoguelikeAchievement"), RedDotController_1.RedDotController
            .UnBindRedDot("RoguelikeShop")
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeCurrencyUpdate, this.RefreshUi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeCurrencyUpdate, this.RefreshUi)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeArchiveSaved, this.aC0)
    }
    OnTick(e) {
        this.RefreshRemainTime()
    }
    lC0() {
        var e = this.rC0?.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_NormalInst,
            i = this.rC0?.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_TowerTrial;
        this.tC0?.SetProcessingState(i), this.iC0?.SetProcessingState(e)
    }
    pT0() {
        this.tC0?.SetTxtScore(this.Fho.SeasonData.K_0)
    }
    nC0() {
        if (void 0 === this.oC0) return !1;
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(517);
        e.IsEscViewTriggerCallBack = !1;
        const i = e => {
            e && this.aC0()
        };
        return e.FunctionMap.set(1, () => {
                ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeAchieveGiveUpRequest(i)
            }), e.FunctionMap.set(2, () => {
                var e = new RogueArchiveInfoData_1.RogueArchiveInfoData,
                    e = (e.Update(this.oC0), {
                        Mode: 0,
                        TempRecordInfo: e
                    });
                ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRoguelikeAchieveView(e)
            }), e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController
            .ShowConfirmBoxNew(e), !0
    }
    sC0() {
        if (!this.rC0 || 0 === this.rC0.r6n) return !1;
        var e = this.rC0.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_TowerTrial ? 518 : 530,
            e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e);
        e.IsEscViewTriggerCallBack = !1, this.rC0.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_NormalInst && e
            .SetTextArgs(this.rC0.iqs.toString(), this.rC0.rqs.toString());
        const i = e => {
            e && (this.hC0(), this.pT0())
        };
        return e.FunctionMap.set(1, () => {
                this.rC0?.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_NormalInst && ControllerHolder_1
                    .ControllerHolder.RoguelikeController.RoguelikeResultRequest(this.rC0.r6n, i), this.rC0
                    ?.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_TowerTrial && ControllerHolder_1
                    .ControllerHolder.RoguelikeController.RoguelikeBossChallengeResultRequest(this.rC0.r6n,
                        i)
            }), e.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : (
                        this.rC0?.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_NormalInst && ControllerHolder_1
                        .ControllerHolder.RoguelikeController.RoguelikeStartRequest(!0, this.rC0.r6n, [],
                        0), this.rC0?.X_0 === Protocol_1.Aki.Protocol.ou0.Proto_TowerTrial &&
                        ControllerHolder_1.ControllerHolder.RoguelikeController
                        .RoguelikeBossChallengeStartRequest(this.rC0.r6n, 0))
            }), e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController
            .ShowConfirmBoxNew(e), !0
    }
    RefreshRemainTime() {
        var e = this.GetItem(13),
            i = this.GetText(12),
            t = this.Fho.GetRogueActivityState();
        0 === t ? (this.iC0?.SetActive(!0), this.tC0?.SetActive(!0), e.SetUIActive(!1), t = this.Fho
            .EndOpenTime - TimeUtil_1.TimeUtil.GetServerTime(), t = TimeUtil_1.TimeUtil
            .GetRemainTimeDataFormat3(t), i.SetText(t.CountDownText)) : (this.iC0?.SetActive(!1), this.tC0
            ?.SetActive(!1), e.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(i,
                "Rogue_Function_End_Tip"))
    }
    async u4C() {
        var e, i = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
            ?.SeasonData;
        void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37, "肉鸽赛季数据不存在") : ([, i, e] =
            await Promise.all([ControllerHolder_1.ControllerHolder.RoguelikeController
                .RoguelikeTalentInfoRequest(i.UHn), ControllerHolder_1.ControllerHolder
                .RoguelikeController.RoguelikeLastInfoRequestAsync(), ControllerHolder_1
                .ControllerHolder.RoguelikeController.RoguelikeInstExtraInfoRequest()
            ]), e ? (e = e.GxC.NxC, this._4C = this.c4C(e), i?.oqs && (this.rC0 = i.nqs[0]), i?.Y_0?.oqs &&
                (this.oC0 = i?.Y_0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37,
                "RoguelikeInstExtraInfoRequest失败,RoguelikeActivityView界面初始化失败"))
    }
    c4C(e) {
        var i = [],
            t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_RoguelikeNewPhantomUnlock);
        for (const r of e) {
            var o = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(r);
            !o || 0 === o.UnlockInst || t.Has(r) || (t.Add(r), i.push(r))
        }
        return i
    }
}
exports.RoguelikeActivityView = RoguelikeActivityView;
//# sourceMappingURL=RoguelikeActivityView.js.map
