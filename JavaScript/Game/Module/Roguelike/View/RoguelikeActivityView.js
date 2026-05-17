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
    PayShopViewData_1 = require("../../PayShop/PayShopData/PayShopViewData"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeController_1 = require("../RoguelikeController"),
    RoguelikeBlackFlowerItem_1 = require("./RoguelikeBlackFlowerItem");
class RoguelikeActivityView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CaptionItem = void 0, this.Fho = void 0, this.Sgl = void 0, this._4C = [], this.OnBtnShop = () => {
            var e, i;
            2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (i = this.Fho.SeasonData) && 0 !== (i = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(i.UHn)).ShopId && ((e = new PayShopViewData_1.PayShopViewData).ShowShopIdList = [i.ShopId], e.PayShopId = i.ShopId, ModelManager_1.ModelManager.RoguelikeModel?.RecordRoguelikeShopRedDot(!0), i = TimeUtil_1.TimeUtil.GetNextDayTimeStamp(), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeShopNextTimeStamp, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoguelikeDataUpdate), ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopView(e))
        }, this.OnBtnSkillTreeClick = () => {
            var e;
            2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : (e = this.Fho?.SeasonData) && RoguelikeController_1.RoguelikeController.OpenRoguelikeSkillView(e.UHn)
        }, this.OnBtnDoorClick = () => {
            var e;
            2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (e = this.Fho?.SeasonData) && 0 !== ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn).Achievement && UiManager_1.UiManager.OpenView("RoguelikeAchievementView")
        }, this.OnBtnConfirmClick = () => {
            ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : 2 === this.Fho.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : RoguelikeController_1.RoguelikeController.EnterCurrentRogueEntrance()
        }, this.RefreshUi = () => {
            var e, i = this.Fho?.SeasonData;
            i && (e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId()?.WeekTokenMaxCount ?? 1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "Roguelike_ActivityMain_ScoreProgress", i.yqs, e)), this.RefreshRemainTime()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UITexture],
            [6, UE.UIButtonComponent],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.OnBtnSkillTreeClick],
            [3, this.OnBtnDoorClick],
            [4, this.OnBtnConfirmClick],
            [6, this.OnBtnShop]
        ]
    }
    async OnBeforeStartAsync() {
        var e;
        this.Fho = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData(), void 0 === this.Fho ? Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 37, "RoguelikeActivityView没有活动数据") : (await this.u4C(), void 0 === (e = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData) ? Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37, "肉鸽赛季数据不存在") : (await RoguelikeController_1.RoguelikeController.RoguelikeTalentInfoRequest(e.UHn), 1 === this.Fho.GetRogueActivityState() && await RoguelikeController_1.RoguelikeController.RoguelikeLastInfoRequestAsync(), ModelManager_1.ModelManager.RoguelikeModel.HasBlackFlowerDrop() ? (this.Sgl = new RoguelikeBlackFlowerItem_1.RoguelikeBlackFlowerItem, await this.Sgl.CreateByActorAsync(this.GetItem(14).GetOwner()), this.AddChild(this.Sgl)) : this.GetItem(14).SetUIActive(!1)))
    }
    OnStart() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetCloseCallBack(() => {
            UiManager_1.UiManager.CloseView(this.Info.Name)
        });
        var e = this.Fho.LocalConfig;
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), e.DescTheme), this.RefreshUi(), 0 < this._4C.length) && UiManager_1.UiManager.OpenView("RoguelikePhantomNewUnlockView", this._4C)
    }
    OnBeforeShow() {
        RedDotController_1.RedDotController.BindRedDot("RogueSkillUnlock", this.GetItem(8)), RedDotController_1.RedDotController.BindRedDot("RoguelikeAchievement", this.GetItem(9)), RedDotController_1.RedDotController.BindRedDot("RoguelikeShop", this.GetItem(10), e => {
            this.GetItem(10)?.SetUIActive(e)
        })
    }
    OnBeforeHide() {
        RedDotController_1.RedDotController.UnBindRedDot("RogueSkillUnlock"), RedDotController_1.RedDotController.UnBindRedDot("RoguelikeAchievement"), RedDotController_1.RedDotController.UnBindRedDot("RoguelikeShop")
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeCurrencyUpdate, this.RefreshUi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeCurrencyUpdate, this.RefreshUi)
    }
    OnTick(e) {
        this.RefreshRemainTime()
    }
    RefreshRemainTime() {
        var e = this.GetButton(4),
            i = this.GetItem(13),
            o = this.GetText(12),
            t = this.Fho.GetRogueActivityState();
        0 === t ? (e.RootUIComp.SetUIActive(!0), i.SetUIActive(!1), t = this.Fho.EndOpenTime - TimeUtil_1.TimeUtil.GetServerTime(), t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(t), o.SetText(t.CountDownText)) : (e.RootUIComp.SetUIActive(!1), i.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(o, "Rogue_Function_End_Tip"))
    }
    async u4C() {
        var e = await ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeInstExtraInfoRequest();
        e ? (e = e.GxC.NxC, this._4C = this.c4C(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37, "RoguelikeInstExtraInfoRequest失败,RoguelikeActivityView界面初始化失败")
    }
    c4C(e) {
        var i = [],
            o = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoguelikeNewPhantomUnlock);
        for (const r of e) {
            var t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(r);
            !t || 0 === t.UnlockInst || o.Has(r) || (o.Add(r), i.push(r))
        }
        return i
    }
}
exports.RoguelikeActivityView = RoguelikeActivityView;
//# sourceMappingURL=RoguelikeActivityView.js.map