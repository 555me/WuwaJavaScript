"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    InputEnums_1 = require("../../../Input/InputEnums"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    UiProhibitFightInputCenter_1 = require("../../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter"),
    MissionViewItem_1 = require("../../BattleUi/Views/MissionView/MissionViewItem"),
    MissionViewStepTextUtil_1 = require("../../BattleUi/Views/MissionView/MissionViewStepTextUtil"),
    CaptionItem_1 = require("./CaptionItem"),
    MobileControlItem_1 = require("./Control/MobileControlItem"),
    PcControlItem_1 = require("./Control/PcControlItem"),
    EndlessSpeedUpTips_1 = require("./EndlessSpeedUpTips"),
    MissionItem_1 = require("./Mission/MissionItem"),
    NextTetrominoItem_1 = require("./NextTetrominoItem"),
    PrepareCountDownItem_1 = require("./PrepareCountDownItem");
class SlidingBlocksView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.dZC = void 0, this._fl = void 0, this.mZC = void 0, this.lqe = void 0, this
            .gZC = void 0, this.hRp = void 0, this.fZC = void 0, this.eUl = !1, this.me0 = void 0, this.lRp =
        () => {
                this._Rp()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [12, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0),
            t = this.GetItem(4),
            e = this.GetText(5),
            s = this.GetItem(6),
            n = this.GetText(7),
            r = this.GetItem(8),
            o = this.GetText(9),
            a = this.GetItem(3),
            h = (this.GetSprite(10)
                ?.SetUIActive(!1), this.OpenParam ?? Info_1.Info.OperationType),
            _ = (this.eUl = 1 === h, ModelManager_1.ModelManager.SlidingBlocksModel.GameData);
        switch (_.PlayMode) {
            case "Normal":
                r.SetUIActive(!1), s.SetUIActive(!1), t.SetUIActive(!0), e.SetText(_.Time?.toString() ?? ""),
                    await this.CZC(), await this.Efl(), await this.pZC(), await this.U3e();
                break;
            case "Endless":
                t.SetUIActive(!1), s.SetUIActive(!0), n.SetText(_.Score.toString()), r.SetUIActive(!0), o
                    .SetText(_.SpeedLevel.toString()), await this.CZC(), await this.Efl(), await this.pZC(),
                    await this.U3e(), await this.uRp();
                break;
            case "MainLine":
                t.SetUIActive(!1), s.SetUIActive(!1), r.SetUIActive(!1), a.SetUIActive(!1), i.SetUIActive(!1),
                    this.GetItem(11)
                    ?.SetUIActive(!1), this.GetTexture(12)
                    ?.SetUIActive(!1), await this.pZC()
        }
        await this.vZC()
    }
    async vZC() {
        this.eUl ? (this.dZC = new MobileControlItem_1.MobileControlItem, await this.dZC
            .CreateByResourceIdAsync("UiItem_CubeLevelFight", this.GetItem(1))) : (this.dZC =
            new PcControlItem_1.PcControlItem, await this.dZC.CreateByResourceIdAsync(
                "PC_UiItem_CubeLevelFight", this.GetItem(1)))
    }
    async Efl() {
        this._fl = new PrepareCountDownItem_1.PrepareCountDownItem(Vector_1.Vector.Create()
            .ToUeVector()), await this._fl.CreateByResourceIdAsync("UiItem_CubeCountdown", this.GetItem(1))
    }
    async pZC() {
        var i = this.GetItem(2),
            e = "UiItem_MissionNormal";
        if ("MainLine" === ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode) {
            this.fZC = [];
            var s = new MissionViewItem_1.MissionViewItem;
            s.OpenParam = 1, await s.CreateByResourceIdAsync(e, i);
            let t = ModelManager_1.ModelManager.LevelPlayModel.GetTrackLevelPlayInfo();
            t || (this.me0 = new CustomPromise_1.CustomPromise, n = TimerSystem_1.TimerSystem.Forever(() => {
                var i;
                (t = ModelManager_1.ModelManager.LevelPlayModel.GetTrackLevelPlayInfo()) && (i = t
                    ?.Tree?.GetBlackBoard()
                    ?.CreateShowData(!0)) && !MissionViewStepTextUtil_1.MissionViewStepTextUtil
                    .CheckShowConfigEmpty(i) && this.me0?.SetResult()
            }, 1e3), await this.me0.Promise, TimerSystem_1.TimerSystem.Remove(n));
            var n = t?.Tree?.GetBlackBoard()
                ?.CreateShowData(!0);
            n && s.StartShow(0, n, !1), this.fZC.push(s)
        } else this.gZC = new MissionItem_1.MissionItem, await this.gZC.CreateByResourceIdAsync(e, i)
    }
    async CZC() {
        this.mZC = new NextTetrominoItem_1.NextTetrominoItem, await this.mZC.CreateByActorAsync(this.GetItem(3)
            .GetOwner())
    }
    async U3e() {
        this.lqe = new CaptionItem_1.CaptionItem, await this.lqe.CreateByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    async uRp() {
        this.hRp = new EndlessSpeedUpTips_1.EndlessSpeedUpTips, await this.hRp.CreateByResourceIdAsync(
            "UiItem_CubeCountdownTips", this.GetItem(1))
    }
    OnStart() {
        this.Fk1(), this.Ghh(!1)
    }
    OnAfterShow() {
        if (this.dZC?.Show(), this.mZC?.Show(), this.gZC?.Show(), this.lqe?.Show(), "MainLine" !==
            ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode && (ModelManager_1.ModelManager
                .BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(3), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.ActiveBattleView)), this.fZC)
            for (const i of this.fZC) i.OnPanelShow()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SlidingBlockCheckLineClear, this.lRp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SlidingBlockCheckLineClear, this.lRp)
    }
    OnAfterHide() {
        if ("MainLine" !== ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode && ModelManager_1
            .ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(3), this.fZC)
            for (const i of this.fZC) i.OnPanelHide()
    }
    OnBeforeDestroy() {
        if (this.Ghh(!0), this.Vk1(), this.dZC?.Destroy(), this._fl?.Destroy(), this.mZC?.Destroy(), this.gZC
            ?.Destroy(), this.lqe?.Destroy(), this.fZC)
            for (const i of this.fZC) i.Destroy()
    }
    OnTick(i) {
        if (this.yZC(), this.dZC?.OnTick(i), this._fl?.OnTick(i), this.mZC?.OnTick(i), this.gZC?.OnTick(i), this
            .fZC)
            for (const e of this.fZC) e.OnRefresh(i, 0);
        var t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        this.GetText(9)
            .SetText(t.SpeedLevel.toString()), this.GetText(7)
            .SetText(t.Score.toString())
    }
    yZC() {
        var i, t, e = this.GetText(5);
        e.IsUIActiveInHierarchy() && (t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.Time, i = Math
            .floor(t % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute), t = Math.floor(t % TimeUtil_1
                .TimeUtil.Minute), e.SetText((i < 10 ? "0" : "") + i + ":" + ((t < 10 ? "0" : "") + t)))
    }
    CheckCondition() {
        return !0
    }
    GetDistributeTags() {
        return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInputTag,
            InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag,
            InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag
        ]
    }
    Fk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name, this)
    }
    Vk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this.Info.Name)
    }
    Ghh(t) {
        var e = InputEnums_1.EInputAction.MaxCount;
        for (let i = 0; i < e; i++) i !== InputEnums_1.EInputAction.跳跃 && i !== InputEnums_1.EInputAction.攀爬 &&
            i !== InputEnums_1.EInputAction.闪避 && ModelManager_1.ModelManager.BattleInputModel.SetInputEnable(i,
                t, 1)
    }
    async _Rp() {
        this.GetSprite(10)
            ?.SetUIActive(!0), await this.hRp?.ShowAsync(), await this.hRp?.HideAsync(), this.GetSprite(10)
            ?.SetUIActive(!1)
    }
}
exports.SlidingBlocksView = SlidingBlocksView;
//# sourceMappingURL=SlidingBlocksView.js.map
