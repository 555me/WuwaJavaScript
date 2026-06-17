"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorMainHudPanel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SpringManorDefine_1 = require("../../../Activity/ActivityContent/SpringManor/SpringManorDefine"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    MissionPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/MissionPanel"),
    FullScreenPanel_1 = require("../../../BattleUi/Views/FullScreenPanel"),
    TrackedMarksView_1 = require("../../../BattleUi/Views/TrackedMarksView"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SpringManorHudButton_1 = require("./SpringManorHudButton"),
    controlBattleChildUiChildList = [18, 19, 43, 24];
class SpringManorMainHudPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.Xut = void 0, this.fpg = new Map, this.gpg = void 0, this.kQg = void 0, this
            .jIg = void 0, this.$Ig = void 0, this.WIg = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "Spring26_MainHud_MissionRemain") ?? "", this.Wkg = void 0, this.Hea = void 0, this.BOg =
            void 0, this.Xet = void 0, this.P$g = () => {
                var e = ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.GetChildVisible(43);
                this.GetItem(27)
                    ?.SetUIActive(e ?? !1), this.GetItem(28)
                    ?.SetUIActive(e ?? !1)
            }, this.AlC = () => {
                var e = ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.GetChildVisible(5);
                this.GetItem(11)
                    ?.SetUIActive(e ?? !1)
            }, this.PAg = () => {
                this.RefreshAtmosphere(), this.BNe()
            }, this.itt = () => {
                this.RefreshAtmosphere(), this.Epg(), this.BNe()
            }, this.Cpg = 0, this.kOg = void 0, this.wOg = void 0, this.qOg = e => {
                this.BOg?.SetValue(e)
            }, this.OOg = () => {
                this.GOg();
                var e = ModelManager_1.ModelManager.SpringManorModel,
                    i = e.GetAtmosphereLevel(),
                    e = (this.GetArtText(6)
                        ?.SetText(i.toString()), this.FOg(this.wOg.Stage), e.ActivityData.GetAtmosphere()),
                    t = ConfigManager_1.ConfigManager.SpringManorConfig?.GetLevelConfigById(i);
                t ? (e = MathUtils_1.MathUtils.Clamp((e - t.AtmosphereNeed) / t.AtmosphereNext, 0, 1), this
                    .kOg = UE.LTweenBPLibrary.FloatTo(this.RootActor, (0, puerts_1.toManualReleaseDelegate)(
                        this.qOg), 0, e), this.kOg.OnCompleteCallBack.Bind(() => {
                        this.GOg()
                    })) : Log_1.Log.CheckError() && Log_1.Log.Error("SpringManor", 90, "获取不到等级配置！" + i)
            }, this.ppg = () => {
                UiManager_1.UiManager.OpenView("Spring26AtmosphereLevelView")
            }, this.h8f = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(4);
                e.FunctionMap.set(2, () => {
                    ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                        ?.LeaveInstanceDungeonRequest()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.wXu = () => {
                UiManager_1.UiManager.OpenView("MenuView")
            }, this.l8f = () => {
                UiManager_1.UiManager.OpenView("Spring26QuestView")
            }, this._8f = () => {
                UiManager_1.UiManager.OpenView("Spring26GameplayEntryView")
            }, this.u8f = () => {
                ControllerHolder_1.ControllerHolder.FurnitureController.OpenFurnitureAreaSelectView()
            }, this.hoc = () => {
                UiManager_1.UiManager.OpenView("Spring26RewardView")
            }, this.F4g = () => {
                ControllerHolder_1.ControllerHolder.FunctionController.OpenFunctionRelateView(10049)
            }, this.N4g = () => {
                UiManager_1.UiManager.OpenView("Spring26RoleSelectView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIArtText],
            [7, UE.UIText],
            [8, UE.UISliderComponent],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UIButtonComponent],
            [18, UE.UIItem],
            [19, UE.UIButtonComponent],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIButtonComponent],
            [25, UE.UIButtonComponent],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.h8f],
            [1, this.wXu],
            [19, this.ppg],
            [24, this.F4g],
            [25, this.N4g]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var e = [];
        e.push(this.ypg()), e.push(this.WJe()), e.push(this.V4g()), e.push(this.qQg()), this.Xet =
            new SpringManorQuestButton, this.Xet.ClickCallback = this.l8f, e.push(this.Xet
                .CreateThenShowByActorAsync(this.GetItem(10)
                    .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.Spg(), this.Mpg(), this.jIg = this.GetItem(15), this.$Ig = this.GetText(16), this.BOg = this
            .GetSlider(8), this.Wkg = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(20)), this
            .Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.Wkg?.Clear()
    }
    dde() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SpringManorFunctionOpenNotify, this.itt),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SpringManorAtmosphereUpdate, this.PAg),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SpringManorTaskUpdateNotify, this.itt),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddNewQuest, this.itt), RedDotController_1
            .RedDotController.BindRedDot("FurnitureEntranceRedDot", this.GetItem(22)), RedDotController_1
            .RedDotController.BindRedDot("SpringManorGameEntrance", this.GetItem(21)), ModelManager_1
            .ModelManager.BattleUiModel?.ChildViewData?.AddCallback(43, this.P$g), ModelManager_1.ModelManager
            .BattleUiModel?.ChildViewData?.AddCallback(5, this.AlC)
    }
    Cde() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SpringManorFunctionOpenNotify, this.itt),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SpringManorAtmosphereUpdate, this.PAg),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SpringManorTaskUpdateNotify, this.itt),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddNewQuest, this.itt),
            RedDotController_1.RedDotController.UnBindRedDot("FurnitureEntranceRedDot"), RedDotController_1
            .RedDotController.UnBindRedDot("SpringManorGameEntrance"), ModelManager_1.ModelManager.BattleUiModel
            ?.ChildViewData?.RemoveCallback(43, this.P$g), ModelManager_1.ModelManager.BattleUiModel
            ?.ChildViewData?.RemoveCallback(5, this.AlC)
    }
    BNe() {
        var e = ModelManager_1.ModelManager.SpringManorModel?.ActivityData?.HasAtmosphereRedDot() ?? !1,
            e = (this.GetItem(26)
                ?.SetUIActive(e), ModelManager_1.ModelManager.SpringManorModel?.ActivityData
            ?.HasRewardRedDot() ?? !1);
        this.GetItem(23)
            ?.SetUIActive(e), this.Xet?.RefreshRedDot()
    }
    Spg() {
        this.Visible = !0, this.ShowBattleChildViewPanel()
    }
    OnShowBattleChildViewPanel(e) {
        this.gpg?.OnShowBattleChildViewPanel(), this.Xut?.ShowBattleChildViewPanel(), this.AlC(), this.QIg(!0),
            void 0 !== ModelManager_1.ModelManager.SpringManorModel?.ActivityData ? this.itt() : EventSystem_1
            .EventSystem.Once(EventDefine_1.EEventName.OnActivityUpdate, this.itt), this.Hea
            ?.StopCurrentSequence(), this.Hea?.PlaySequencePurely(e ? "Start" : "ShowView"), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.UpdateFurnitureEntranceRedDot), this.dde()
    }
    OnHideBattleChildViewPanel() {
        this.gpg?.OnHideBattleChildViewPanel(), this.Xut?.HideBattleChildViewPanel(), this.QIg(!1), this.Hea
            ?.StopCurrentSequence(), this.Hea?.PlaySequencePurely("Close"), this.GOg(), this.Cde()
    }
    OnTickBattleChildViewPanel(e) {
        this.CheckMissionTrack(), this.Xut?.OnTickBattleChildViewPanel(e), this.sSt()
    }
    Reset() {
        this.Xut?.Reset()
    }
    OnAfterTickBattleChildViewPanel(e) {
        this.gpg?.Update(e)
    }
    QIg(i) {
        controlBattleChildUiChildList.forEach(e => {
            ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(0, e, i, !0)
        })
    }
    async qQg() {
        this.kQg = new FullScreenPanel_1.FullScreenPanel, this.kQg.OpenParam = 24, await this.kQg
            .CreateThenShowByActorAsync(this.GetItem(29)
                .GetOwner())
    }
    async WJe() {
        var e = this.GetItem(18);
        this.gpg = await this.NewStaticChildViewAsync(e.GetOwner(), TrackedMarksView_1.TrackedMarksView), this
            .gpg?.SetUiActive(!0)
    }
    async ypg() {
        var e = this.GetItem(11),
            i = (this.Xut = new MissionPanel_1.MissionPanel, this.Xut.OpenParam = 5, ModelManager_1.ModelManager
                .QuestNewModel.GetCurTrackedQuest()
                ?.Id ?? 0);
        this.Xut.SetRestoreWhenInit(ModelManager_1.ModelManager.SpringManorModel.IsMainQuest(i)), await this.Xut
            .CreateThenShowByResourceIdAsync("UiItem_Mission", e), this.Xut.GetRootItem()
            .SetAnchorOffset(new UE.Vector2D(0, 0))
    }
    SetTipsVisible(e) {
        this.jIg?.SetUIActive(e)
    }
    SetTipsText(e) {
        e = StringUtils_1.StringUtils.Format(this.WIg, e);
        this.$Ig?.SetText(e)
    }
    sSt() {
        var e;
        0 !== this.Cpg || ModelManager_1.ModelManager.SpringManorModel.CheckMainQuestIsFinished() ? this
            .SetTipsVisible(!1) : (e = this.Ipg(), e = ModelManager_1.ModelManager.SpringManorModel
                .GetMainQuestRemainTimeText(e), this.SetTipsVisible(void 0 !== e), void 0 !== e && this
                .SetTipsText(e))
    }
    Ipg() {
        return ModelManager_1.ModelManager.SpringManorModel.GetMainQuestId() ?? 0
    }
    CheckMissionTrack() {
        var e, i = this.Ipg(),
            t = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest();
        i === t?.Id ? this.Cpg = i : !(e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i)) || e
            .IsSuspend() ? (t && ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(t.Id,
                !1, 2), this.Cpg = 0) : (this.Cpg = i, ControllerHolder_1.ControllerHolder.QuestNewController
                .RequestTrackQuest(i, !0, 2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnLogicTreeTrackUpdate, e.Tree.BtType, e.Tree.TreeIncId))
    }
    NOg() {
        var e, i, t;
        this.wOg && (i = (t = ModelManager_1.ModelManager.SpringManorModel)
            .ActivityData.GetAtmosphere(), e = t.GetNextLevel(), t = t.GetLevelNeedExp(e), this
            .RefreshAtmosphereProgressText(this.wOg.OldLevel, i, t), e = this.wOg.OldLevel, (i =
                ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigById(e)) ? (t = MathUtils_1
                .MathUtils.Clamp((this.wOg.OldAtmosphere - i.AtmosphereNeed) / i.AtmosphereNext, 0, 1), this
                .kOg = UE.LTweenBPLibrary.FloatTo(this.RootActor, (0, puerts_1.toManualReleaseDelegate)(this
                    .qOg), t, 1), this.kOg.OnCompleteCallBack.Bind(this.OOg)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("SpringManor", 90, "获取不到等级配置！" + e))
    }
    FOg(e) {
        this.GetItem(3)
            ?.SetUIActive(1 === e || 2 === e), this.GetItem(4)
            ?.SetUIActive(2 === e || 3 === e), this.GetItem(5)
            ?.SetUIActive(3 === e), 1 < e && (e = SpringManorDefine_1.atmosphereLevelUpSeqName[e - 2], this.Wkg
                ?.StopCurrentSequence(), this.Wkg?.PlaySequencePurely(e)), this.Wkg?.PlaySequencePurely(
                "NumChange")
    }
    GOg() {
        this.kOg && (this.kOg.Kill(), this.kOg = void 0)
    }
    RefreshAtmosphere() {
        this.kOg && this.GOg();
        var e, i, t, s = ModelManager_1.ModelManager.SpringManorModel.GetAtmosphereStageUpParam();
        s ? (this.wOg = s, this.NOg()) : (e = (s = ModelManager_1.ModelManager.SpringManorModel)
            .GetAtmosphereLevel(), i = s.ActivityData.GetAtmosphere(), t = s.GetNextLevel(), t = s
            .GetLevelNeedExp(t), s = s.GetAtmosphereLevelStage(e), this.RefreshPassBg(s), this
            .RefreshAtmosphereProgressText(e, i, t), (s = ConfigManager_1.ConfigManager.SpringManorConfig
                ?.GetLevelConfigById(e)) ? (t = MathUtils_1.MathUtils.Clamp((i - s.AtmosphereNeed) / s
                .AtmosphereNext, 0, 1), this.BOg?.SetValue(t)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "SpringManor", 90, "获取不到等级配置！" + e))
    }
    RefreshPassBg(e) {
        this.GetItem(3)
            ?.SetUIActive(1 === e), this.GetItem(4)
            ?.SetUIActive(2 === e), this.GetItem(5)
            ?.SetUIActive(3 === e)
    }
    RefreshAtmosphereProgressText(e, i, t) {
        this.GetArtText(6)
            ?.SetText(e.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
                "Spring26_MainHud_PassProgress", i, t)
    }
    async V4g() {
        var e = [],
            i = new SpringManorHudButton_1.SpringManorHudButton,
            i = (i.SetAction(InputMappingsDefine_1.actionMappings.切换角色1), i.ClickCallBack = this._8f, e.push(i
                .CreateThenShowByActorAsync(this.GetItem(12)
                    .GetOwner())), new SpringManorHudButton_1.SpringManorHudButton),
            i = (i.SetAction(InputMappingsDefine_1.actionMappings.切换角色2), i.ClickCallBack = this.u8f, e.push(i
                .CreateThenShowByActorAsync(this.GetItem(14)
                    .GetOwner())), new SpringManorHudButton_1.SpringManorHudButton);
        i.SetAction(InputMappingsDefine_1.actionMappings.切换角色3), i.ClickCallBack = this.hoc, e.push(i
            .CreateThenShowByActorAsync(this.GetItem(13)
                .GetOwner())), await Promise.all(e)
    }
    Mpg() {
        this.fpg.set(0, this.GetItem(12)), this.fpg.set(3, this.GetItem(14))
    }
    Epg() {
        const t = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
        this.fpg.forEach((e, i) => {
            i = t.IsFunctionUnlocked(i);
            e.SetUIActive(i)
        })
    }
}
exports.SpringManorMainHudPanel = SpringManorMainHudPanel;
class SpringManorQuestButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ClickCallback = void 0, this.nqe = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    RefreshRedDot() {
        var e = ModelManager_1.ModelManager.SpringManorModel?.ActivityData.HasAnySubQuestRedDot() ?? !1;
        this.GetItem(1)
            ?.SetUIActive(e)
    }
}
//# sourceMappingURL=SpringManorMainHudPanel.js.map
