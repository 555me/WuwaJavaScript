"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeActivityView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotController_1 = require("../../../RedDot/RedDotController");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../Ui/UiManager");
ActivityRogueController_1 = require("../../Activity/ActivityContent/RougeActivity/ActivityRogueController");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
PayShopViewData_1 = require("../../PayShop/PayShopData/PayShopViewData");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../Util/LguiUtil");
RogueArchiveInfoData_1 = require("../Define/RogueArchiveInfoData");
RoguelikeBossChallengeButtonItem_1 = require("./BossChallenge/RoguelikeBossChallengeButtonItem");
RoguelikeActivityNormalInstButton_1 = require("./Item/RoguelikeActivityNormalInstButton");
RoguelikeBlackFlowerItem_1 = require("./RoguelikeBlackFlowerItem");
class RoguelikeActivityView extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.CaptionItem = void 0;
        this.Fho = void 0;
        this.Sgl = void 0;
        this.tt0 = void 0;
        this.it0 = void 0;
        this.rt0 = void 0;
        this.ot0 = void 0;
        this._4C = [];
        this.OnBtnShop = () =>
        {

            var e, i;
            2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (e = this.Fho.SeasonData) && 0 !== (e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn)).ShopId && ((i = new PayShopViewData_1.PayShopViewData).ShowShopIdList = [e.ShopId]; i.PayShopId = e.ShopId, ModelManager_1.ModelManager.RoguelikeModel.RecordRoguelikeShopRedDot(), ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopView(i))
        };
        this.OnBtnSkillTreeClick = () =>
        {

            var e;
            2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : (e = this.Fho?.SeasonData) && ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRoguelikeSkillView(e.UHn)
        };
        this.OnBtnDoorClick = () =>
        {

            var e;
            2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (e = this.Fho?.SeasonData) && 0 !== ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn).Achievement && UiManager_1.UiManager.OpenView("RoguelikeAchievementView")
        };
        this.OnBtnConfirmClick = () =>
        {

            ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : 2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : this.nt0() || this.st0() || ControllerHolder_1.ControllerHolder.RoguelikeController.EnterCurrentRogueEntrance()
        };
        this.OnBtnBossChallengeClick = () =>
        {

            ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : 2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : this.nt0() || this.st0() || ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRoguelikeAchieveView(
            {

                Mode: 1
            })
        };
        this.at0 = () =>
        {

            this.ot0 = void 0
        };
        this.ht0 = () =>
        {

            this.rt0 = void 0;
            this.lt0()
        };
        this.RefreshUi = () =>
        {

            var e;
            i = this.Fho?.SeasonData;
            i && (e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId()?.WeekTokenMaxCount ?? 1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "Roguelike_ActivityMain_ScoreProgress", i.yqs, e));
            this.RefreshRemainTime()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.OnBtnSkillTreeClick], [3;
this.OnBtnDoorClick], [6;
this.OnBtnShop]]
    }
    async OnBeforeStartAsync()
    {

        this.Fho = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData(), void 0 === this.Fho ? Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 37, "RoguelikeActivityView没有活动数据") : (await this.u4C(), ModelManager_1.ModelManager.RoguelikeModel.HasBlackFlowerDrop() ? (this.Sgl = new RoguelikeBlackFlowerItem_1.RoguelikeBlackFlowerItem, await this.Sgl.CreateByActorAsync(this.GetItem(14).GetOwner()); this.AddChild(this.Sgl)) : this.GetItem(14).SetUIActive(!1), ModelManager_1.ModelManager.RoguelikeModel.HasBossChallengeMode() ? (this.tt0 = new RoguelikeBossChallengeButtonItem_1.RoguelikeChallengeButtonItem, await this.tt0.CreateThenShowByActorAsync(this.GetItem(15).GetOwner()); this.tt0.SetButtonCallback(this.OnBtnBossChallengeClick); this.Ji0()) : this.GetItem(15).SetUIActive(!1); this.it0 = new RoguelikeActivityNormalInstButton_1.RoguelikeActivityNormalInstButton, await this.it0.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()); this.it0.SetButtonCallback(this.OnBtnConfirmClick); this.lt0())
    }
    OnStart()
    {

        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.CaptionItem.SetCloseCallBack(() =>
        {

            UiManager_1.UiManager.CloseView(this.Info.Name)
        });
        var e = this.Fho.LocalConfig;
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), e.DescTheme); this.RefreshUi(), 0 < this._4C.length && UiManager_1.UiManager.OpenView("RoguelikePhantomNewUnlockView"; this._4C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeArchiveSaved; this.at0))
    }
    OnBeforeShow()
    {

        RedDotController_1.RedDotController.BindRedDot("RogueSkillUnlock"; this.GetItem(8)), RedDotController_1.RedDotController.BindRedDot("RoguelikeAchievement"; this.GetItem(9)), RedDotController_1.RedDotController.BindRedDot("RoguelikeShop"; this.GetItem(10); e =>
        {

            this.GetItem(10)?.SetUIActive(e)
        })
    }
    OnBeforeHide()
    {

        RedDotController_1.RedDotController.UnBindRedDot("RogueSkillUnlock"), RedDotController_1.RedDotController.UnBindRedDot("RoguelikeAchievement"), RedDotController_1.RedDotController.UnBindRedDot("RoguelikeShop")
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeCurrencyUpdate; this.RefreshUi)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeCurrencyUpdate; this.RefreshUi)
    }
    OnBeforeDestroy()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeArchiveSaved; this.at0)
    }
    OnTick(e)
    {

        this.RefreshRemainTime()
    }
    lt0()
    {

        var e = this.rt0?.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_NormalInst;
        i = this.rt0?.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_TowerTrial;
        this.tt0?.SetProcessingState(i);
        this.it0?.SetProcessingState(e)
    }
    Ji0()
    {

        this.tt0?.SetTxtScore(this.Fho.SeasonData.wzp)
    }
    nt0()
    {

        if (void 0 === this.ot0) return !1;
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(517);
        e.IsEscViewTriggerCallBack = !1;
        const i = e =>
        {

            e && this.at0()
        };
        return e.FunctionMap.set(1, () =>
        {

            ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeAchieveGiveUpRequest(i)
        }), e.FunctionMap.set(2, () =>
        {

            var e = new RogueArchiveInfoData_1.RogueArchiveInfoData;
            e = (e.Update(this.ot0),
            {

                Mode: 0,
                TempRecordInfo: e
            });
            ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRoguelikeAchieveView(e)
        });
        e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e), !0
    }
    st0()
    {

        if (!this.rt0 || 0 === this.rt0.r6n) return !1;
        var e = this.rt0.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_TowerTrial ? 518 : 530;
        e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e);
        e.IsEscViewTriggerCallBack = !1;
        this.rt0.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_NormalInst && e.SetTextArgs(this.rt0.iqs.toString(); this.rt0.rqs.toString());
        const i = e =>
        {

            e && (this.ht0(); this.Ji0())
        };
        return e.FunctionMap.set(1, () =>
        {

            this.rt0?.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_NormalInst && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeResultRequest(this.rt0.r6n, i);
            this.rt0?.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_TowerTrial && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeBossChallengeResultRequest(this.rt0.r6n, i)
        }), e.FunctionMap.set(2, () =>
        {

            ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : (this.rt0?.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_NormalInst && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeStartRequest(!0; this.rt0.r6n, [], 0); this.rt0?.Pzp === Protocol_1.Aki.Protocol.Ozp.Proto_TowerTrial && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeBossChallengeStartRequest(this.rt0.r6n, 0))
        });
        e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e), !0
    }
    RefreshRemainTime()
    {

        var e = this.GetItem(13);
        i = this.GetText(12);
        t = this.Fho.GetRogueActivityState();
        0 === t ? (this.it0?.SetActive(!0); this.tt0?.SetActive(!0); e.SetUIActive(!1); t = this.Fho.EndOpenTime - TimeUtil_1.TimeUtil.GetServerTime(); t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(t); i.SetText(t.CountDownText)) : (this.it0?.SetActive(!1); this.tt0?.SetActive(!1); e.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(i, "Rogue_Function_End_Tip"))
    }
    async u4C()
    {

        var e;
        i = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37, "肉鸽赛季数据不存在") : ([, i, e] = await Promise.all([ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeTalentInfoRequest(i.UHn), ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeLastInfoRequestAsync(), ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeInstExtraInfoRequest()]), e ? (e = e.GxC.NxC; this._4C = this.c4C(e), i?.oqs && (this.rt0 = i.nqs[0]), i?.Azp?.oqs && (this.ot0 = i?.Azp)) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37, "RoguelikeInstExtraInfoRequest失败,RoguelikeActivityView界面初始化失败"))
    }
    c4C(e)
    {

        var i = [];
        t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoguelikeNewPhantomUnlock);
        for (const r of e)
        {

            var o = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(r);
            !o || 0 === o.UnlockInst || t.Has(r) || (t.Add(r), i.push(r))
        }
        return i
    }
}
exports.RoguelikeActivityView = RoguelikeActivityView;
//# sourceMappingURL=RoguelikeActivityView.js.map
