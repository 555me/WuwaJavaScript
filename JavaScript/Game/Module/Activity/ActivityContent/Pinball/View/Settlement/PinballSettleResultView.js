"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleResultView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../../../RedDot/RedDotController"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballSettleDialogView_1 = require("./PinballSettleDialogView"),
    PinballSettleFailTipsView_1 = require("./PinballSettleFailTipsView"),
    PinballSettleProgressRewardView_1 = require("./PinballSettleProgressRewardView"),
    PinballSettleResultBonusStrategy_1 = require("./PinballSettleResultBonusStrategy"),
    PinballSettleResultDailyStrategy_1 = require("./PinballSettleResultDailyStrategy"),
    PinballSettleResultNormalStrategy_1 = require("./PinballSettleResultNormalStrategy"),
    PinballSettleResultTowerStrategy_1 = require("./PinballSettleResultTowerStrategy"),
    PinballSettleRewardView_1 = require("./PinballSettleRewardView"),
    PinballSettleUnlockTipsView_1 = require("./PinballSettleUnlockTipsView"),
    PinballStarItemView_1 = require("./PinballStarItemView");
class PinballSettleResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.StarLayout = void 0, this.DamageLayout = void 0, this
            .BtnLeft = void 0, this.BtnRight = void 0, this.DialogView = void 0, this.RewardView = void 0, this
            .ProgressRewardView = void 0, this.FailTipsView = void 0, this.UnlockTipsView = void 0, this
            .Strategy = void 0, this.oAC = () => {
                UiManager_1.UiManager.OpenView("PinballShopView")
            }, this.fa_ = () => {
                UiManager_1.UiManager.OpenView("PinballRoleView")
            }, this.sAC = () => {
                this.Strategy?.OnClickBtnRestart?.(() => {
                    this.CloseMe()
                })
            }, this.XRo = () => {
                this.Strategy?.OnClickBtnNext?.(() => {
                    this.CloseMe()
                })
            }, this.i71 = () => {
                this.Strategy?.OnClickBtnBack?.(() => {
                    this.CloseMe()
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.SpineSkeletonAnimationComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UIVerticalLayout],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIExtendToggle],
            [19, UE.UIText],
            [20, UE.UIItem],
            [21, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.oAC],
            [3, this.fa_]
        ]
    }
    OnBeforeCreate() {
        switch (this.OpenParam.LevelType) {
            case 1:
                this.Strategy = new PinballSettleResultNormalStrategy_1.PinballSettleResultNormalStrategy;
                break;
            case 2:
                this.Strategy = new PinballSettleResultBonusStrategy_1.PinballSettleResultBonusStrategy;
                break;
            case 4:
                this.Strategy = new PinballSettleResultDailyStrategy_1.PinballSettleResultDailyStrategy;
                break;
            case 3:
                this.Strategy = new PinballSettleResultTowerStrategy_1.PinballSettleResultTowerStrategy
        }
        this.Strategy.Context = this
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.GLf(), this.aAC(), this.hAC(), this.lAC(), this._AC(), this.uAC(), this
            .RefreshRole()
        ])
    }
    async GLf() {
        var t = [];
        this.BtnLeft = new ButtonItem_1.ButtonItem, t.push(this.BtnLeft.CreateThenShowByActorAsync(this.GetItem(
                    14)
                .GetOwner())), this.BtnRight = new ButtonItem_1.ButtonItem, t.push(this.BtnRight
                .CreateThenShowByActorAsync(this.GetItem(15)
                    .GetOwner())), await Promise.all(t), this.BtnLeft.SetRedDotVisible(!1), this.BtnRight
            .SetRedDotVisible(!1)
    }
    async hAC() {
        this.Strategy?.GetIsNeedRewardView?.() ? (this.GetItem(10)
                ?.SetUIActive(!0), this.RewardView = new PinballSettleRewardView_1.PinballSettleRewardView,
                await this.RewardView.CreateByActorAsync(this.GetItem(10)
                    .GetOwner())) : this.GetItem(10)
            ?.SetUIActive(!1)
    }
    async lAC() {
        this.Strategy?.GetIsNeedProgressRewardView?.() ? (this.GetItem(11)
                ?.SetUIActive(!0), this.ProgressRewardView = new PinballSettleProgressRewardView_1
                .PinballSettleProgressRewardView, await this.ProgressRewardView.CreateByActorAsync(this.GetItem(
                        11)
                    .GetOwner())) : this.GetItem(11)
            ?.SetUIActive(!1)
    }
    async aAC() {
        this.Strategy?.GetIsNeedDialogView?.() ? (this.GetItem(5)
                ?.SetUIActive(!0), this.DialogView = new PinballSettleDialogView_1.PinballSettleDialogView,
                await this.DialogView.CreateByActorAsync(this.GetItem(5)
                    .GetOwner())) : this.GetItem(5)
            ?.SetUIActive(!1)
    }
    async _AC() {
        this.Strategy?.GetIsNeedFailTipsView?.() ? (this.GetItem(12)
                ?.SetUIActive(!0), this.FailTipsView = new PinballSettleFailTipsView_1
                .PinballSettleFailTipsView, await this.FailTipsView.CreateByActorAsync(this.GetItem(12)
                    .GetOwner())) : this.GetItem(12)
            ?.SetUIActive(!1)
    }
    async uAC() {
        this.Strategy?.GetIsNeedUnlockTipsView?.() ? (this.GetItem(13)
                ?.SetUIActive(!0), this.UnlockTipsView = new PinballSettleUnlockTipsView_1
                .PinballSettleUnlockTipsView, await this.UnlockTipsView.CreateByActorAsync(this.GetItem(13)
                    .GetOwner())) : this.GetItem(13)
            ?.SetUIActive(!1)
    }
    OnStart() {
        this.UiViewSequence.StartSequenceName = this.OpenParam.IsWin ? "Victory_In" : "Failure_In", this
            .UiViewSequence.ShowSequenceName = this.OpenParam.IsWin ? "Victory_ShowView" : "Failure_ShowView",
            this.K8e(), this.fQg(), this.Saf(), AudioSystem_1.AudioSystem.PostEvent(
                "stop_dungeon_huodong_danzhu_battle"), AudioSystem_1.AudioSystem.PostEvent(
                "stop_dungeon_huodong_danzhu_boss")
    }
    OnDestroy() {
        this.Ovt()
    }
    RefreshTitle() {
        this.Strategy?.RefreshTitle ? this.Strategy.RefreshTitle() : (this.OpenParam.IsWin && LguiUtil_1
            .LguiUtil.TrySetLocalTextNew(this.GetText(19), "Pinball_BattleSettlement_Success"), this
            .GetItem(16)
            ?.SetUIActive(this.OpenParam.IsWin), this.GetItem(17)
            ?.SetUIActive(!this.OpenParam.IsWin))
    }
    fQg() {
        this.StarLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), () => {
                return new PinballStarItemView_1.PinballStarItemView
            }), this.GetItem(6)
            ?.SetUIActive(!1)
    }
    RefreshStarLayout() {
        this.Strategy?.RefreshStarLayout && this.Strategy.RefreshStarLayout()
    }
    RefreshDamageLayout() {
        this.DamageLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(8), () => {
            return new DamageLayoutItemView
        });
        var t, i, e = [];
        for ([t, i] of this.OpenParam.Roles) e.push({
            RoleId: t,
            Damage: i,
            IsWin: this.OpenParam.IsWin
        });
        e.sort((t, i) => i.Damage - t.Damage), this.DamageLayout.RefreshByData(e)
    }
    async RefreshRole() {
        var t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRoleConfigById(this.OpenParam
            .MostValuablePlayerRoleId);
        t ? (await this.SetSpineAssetByPath(t.SpineAtlasPath, t.SpineSkeletonDataPath, this.GetSpine(0)),
            await this.SetSpineAssetByPath(t.SpineAtlasPath, t.SpineSkeletonDataPath, this.GetSpine(1)),
            this.GetSpine(0)
            ?.SetAnimation(0, "Idle_Fight", !0), this.GetSpine(1)
            ?.SetAnimation(0, "Idle_Fight", !0)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "PinballBattle", 87, "星弹奇游角色配置不存在", ["RoleId", this.OpenParam.MostValuablePlayerRoleId])
    }
    Saf() {
        this.RefreshTitle(), this.RefreshStarLayout(), this.RefreshDamageLayout(), this.RefreshButtons(), this
            .RefreshRewards(), this.RefreshProgressRewards(), this.RefreshFailTips(), this.RefreshUnlockTips(),
            this.RefreshDialog(), this.cAC()
    }
    cAC() {
        var t;
        this.OpenParam.IsWin ? this.GetItem(4)
            ?.SetUIActive(!1) : (t = (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(
                    this.OpenParam.LevelId)) && 0 < t.TrailRole.length, this.GetItem(4)
                ?.SetUIActive(!t), this.GetExtendToggle(18)
                ?.SetToggleState(0))
    }
    RefreshButtons() {
        this.Strategy?.RefreshButtons && this.Strategy.RefreshButtons(), this.GetButton(2)
            ?.RootUIComp?.SetUIActive(this.oSp(10153)), this.GetButton(3)
            ?.RootUIComp?.SetUIActive(this.oSp(10152))
    }
    oSp(t) {
        var i;
        return !!ModelManager_1.ModelManager.FunctionModel.IsOpen(t) && !(!(t = ConfigManager_1.ConfigManager
            .FunctionConfig.GetFunctionCondition(t)) || (!(i = ConfigManager_1.ConfigManager
                .ConditionConfig.GetConditionGroupConfig(t.OpenConditionId)) || 0 === i.GroupId
            .length || 1 < i.GroupId.length ? (Log_1.Log.CheckError() && Log_1.Log.Error(
                "PinballBattle", 87, "检查弹射物语功能解锁条件组配置", ["ConditionGroupId", t.OpenConditionId]), 1) : (
                t = i.GroupId[0], (i = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(
                    t)) ? (i = Number(i.LimitParams.get("SubInsId") ?? 0)) <= 0 ? (Log_1.Log
                .CheckError() && Log_1.Log.Error("PinballBattle", 87, "弹射物语功能解锁条件配置解锁关卡ID不存在", [
                    "conditionId", t
                ]), 0) : this.OpenParam.LevelId === i && this.OpenParam.IsFirstPass : (Log_1.Log
                    .CheckError() && Log_1.Log.Error("PinballBattle", 87, "弹射物语功能解锁条件配置不存在", [
                        "conditionId", t
                    ]), 1))))
    }
    RefreshRewards() {
        this.Strategy?.RefreshRewards && this.Strategy.RefreshRewards()
    }
    RefreshProgressRewards() {
        this.Strategy?.RefreshProgressRewards && this.Strategy.RefreshProgressRewards()
    }
    RefreshFailTips() {
        var t;
        this.Strategy?.GetIsNeedFailTipsView?.() && (this.Strategy?.RefreshFailTips ? this.Strategy
            .RefreshFailTips() : (t = ConfigManager_1.ConfigManager.PinballConfig
                ?.GetPinballLevelConfigById(this.OpenParam.LevelId)) ? (this.FailTipsView?.ShowTxt(t
                .FailTipsTxt), this.FailTipsView?.SetUiActive(!0)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("PinballBattle", 87, "星弹奇游关卡配置不存在", ["RoleId", this.OpenParam.LevelId]))
    }
    RefreshDialog() {
        var t;
        this.Strategy?.GetIsNeedDialogView?.() && (this.Strategy?.RefreshDialog ? this.Strategy
        .RefreshDialog() : (t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRoleConfigById(this
                .OpenParam.MostValuablePlayerRoleId)) ? (t = MathUtils_1.MathUtils.GetRandomItem(t
                .FailBubbleTxts)) ? (this.DialogView?.ShowTxt(t), this.DialogView?.SetUiActive(!0)) : Log_1
            .Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "星弹奇游角色配置失败气泡文本不存在", ["RoleId", this
                .OpenParam.MostValuablePlayerRoleId
            ]) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "星弹奇游角色配置不存在", ["RoleId",
                this.OpenParam.MostValuablePlayerRoleId
            ]))
    }
    RefreshUnlockTips() {
        this.Strategy?.RefreshUnlockTips && this.Strategy.RefreshUnlockTips()
    }
    K8e() {
        this.GetItem(20)
            ?.SetUIActive(!1), RedDotController_1.RedDotController.BindRedDot("RedDotPinballRoleFunction", this
                .GetItem(21))
    }
    Ovt() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotPinballRoleFunction", this.GetItem(21))
    }
    BindRestartButton() {
        this.BtnLeft?.SetLocalTextNew("Pinball_BattleSettlement_Button01"), this.BtnLeft?.SetFunction(this.sAC)
    }
    BindNextButton() {
        this.BtnRight?.SetLocalTextNew("Pinball_BattleSettlement_Button02"), this.BtnRight?.SetFunction(this
            .XRo)
    }
    BindBackButton() {
        this.BtnRight?.SetLocalTextNew("Pinball_BattleSettlement_Button03"), this.BtnRight?.SetFunction(this
            .i71)
    }
    ShowStarLayout(t) {
        this.GetItem(6)
            ?.SetUIActive(!0), this.StarLayout?.RefreshByData(t)
    }
    GetNeedAdjustFormation() {
        return 1 === this.GetExtendToggle(18)
            ?.GetToggleState()
    }
    ShowRewards(t) {
        this.RewardView?.SetUiActive(!0), this.RewardView?.ShowRewardList(t)
    }
    ShowRewardsGot() {
        this.RewardView?.SetUiActive(!0), this.RewardView?.ShowRewardGot()
    }
    ShowProgressRewardList(t, i, e) {
        this.ProgressRewardView?.SetUiActive(!0), this.ProgressRewardView?.ShowProgressRewardList(t, i, e)
    }
    ShowSuccessTips(t) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(19), t), this.GetItem(16)
            ?.SetUIActive(!0), this.GetItem(17)
            ?.SetUIActive(!1)
    }
    GetOpenParam() {
        return this.OpenParam
    }
}
exports.PinballSettleResultView = PinballSettleResultView;
class DamageLayoutItemView extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UIText],
            [7, UE.UIText]
        ]
    }
    Refresh(t, i, e) {
        var s, a = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRoleConfigById(t.RoleId);
        a ? (s = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(a.RoleId)) ? (this.TrySetTextureByPath(
                a.MiddleIcon, this.GetTexture(1)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), s
                .Name), this.GetText(7)
            ?.SetText(Math.round(100 * t.Damage)
                .toString()), (t.IsWin ? this.GetSprite(4) : this.GetSprite(5))
            ?.SetFillAmount(t.Damage), this.GetSprite(4)
            ?.SetUIActive(t.IsWin), this.GetSprite(5)
            ?.SetUIActive(!t.IsWin), this.GetSprite(0)
            ?.SetChangeColor(!t.IsWin, this.GetSprite(0)
                .changeColor), this.GetText(2)
            ?.SetChangeColor(!t.IsWin, this.GetText(2)
                .changeColor), this.GetSprite(3)
            ?.SetChangeColor(!t.IsWin, this.GetSprite(3)
                .changeColor), this.GetText(6)
            ?.SetChangeColor(!t.IsWin, this.GetText(6)
                .changeColor), this.GetText(7)
            ?.SetChangeColor(!t.IsWin, this.GetText(7)
                .changeColor)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87,
            "角色表角色配置不存在", ["RoleId", t.RoleId]) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle",
            87, "星弹奇游角色配置不存在", ["RoleId", t.RoleId])
    }
}
//# sourceMappingURL=PinballSettleResultView.js.map
