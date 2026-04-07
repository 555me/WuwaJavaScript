"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    InputEnums_1 = require("../../../Input/InputEnums"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    UiProhibitFightInputCenter_1 = require("../../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter"),
    MissionViewItem_1 = require("../../BattleUi/Views/MissionView/MissionViewItem"),
    MobileControlItem_1 = require("./Control/MobileControlItem"),
    PcControlItem_1 = require("./Control/PcControlItem"),
    MissionItem_1 = require("./Mission/MissionItem"),
    NextTetrominoItem_1 = require("./NextTetrominoItem"),
    PrepareCountDownItem_1 = require("./PrepareCountDownItem");
class SlidingBlocksView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.eKC = void 0, this._fl = void 0, this.tKC = void 0, this.iKC = void 0, this.rKC = void 0, this.eUl = !1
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
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(4),
            t = this.GetText(5),
            e = this.GetItem(6),
            s = this.GetText(7),
            r = this.GetItem(8),
            n = this.GetText(9),
            o = this.GetItem(3),
            a = this.OpenParam,
            h = (this.eUl = void 0 !== a ? 1 === a : Info_1.Info.IsMobilePlatform(), ModelManager_1.ModelManager.SlidingBlocksModel.GameData);
        switch (h.PlayMode) {
            case "Normal":
                r.SetUIActive(!1), e.SetUIActive(!1), i.SetUIActive(!0), t.SetText(h.Time?.toString() ?? ""), await this.oKC(), await this.Efl(), await this.nKC();
                break;
            case "Endless":
                i.SetUIActive(!1), e.SetUIActive(!0), s.SetText(h.Score.toString()), r.SetUIActive(!0), n.SetText(h.SpeedLevel.toString()), await this.oKC(), await this.Efl(), await this.nKC();
                break;
            case "MainLine":
                i.SetUIActive(!1), e.SetUIActive(!1), r.SetUIActive(!1), o.SetUIActive(!1), await this.nKC()
        }
        await this.sKC()
    }
    async sKC() {
        this.eUl ? (this.eKC = new MobileControlItem_1.MobileControlItem, await this.eKC.CreateByResourceIdAsync("UiItem_CubeLevelFight", this.GetItem(1))) : (this.eKC = new PcControlItem_1.PcControlItem, await this.eKC.CreateByResourceIdAsync("PC_UiItem_CubeLevelFight", this.GetItem(1)))
    }
    async Efl() {
        this._fl = new PrepareCountDownItem_1.PrepareCountDownItem(Vector_1.Vector.ZeroVectorDouble), await this._fl.CreateByResourceIdAsync("UiItem_CubeCountdown", this.GetItem(1))
    }
    async nKC() {
        var i, t, e = this.GetItem(2),
            s = "UiItem_MissionNormal";
        "MainLine" === ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode ? (this.rKC = [], await (t = new MissionViewItem_1.MissionViewItem).CreateByResourceIdAsync(s, e), (i = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()) && (i = i.Tree?.GetBlackBoard()?.CreateShowData(!0)) && t.StartShow(0, i, !1), this.rKC.push(t), await (i = new MissionViewItem_1.MissionViewItem).CreateByResourceIdAsync(s, e), (t = ModelManager_1.ModelManager.LevelPlayModel.GetTrackLevelPlayInfo()) && (t = t.Tree?.GetBlackBoard()?.CreateShowData(!0)) && i.StartShow(0, t, !1), this.rKC.push(i)) : (this.iKC = new MissionItem_1.MissionItem, await this.iKC.CreateByResourceIdAsync(s, e))
    }
    async oKC() {
        this.tKC = new NextTetrominoItem_1.NextTetrominoItem, await this.tKC.CreateByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart() {
        this.Fk1(), this.Ghh(!1)
    }
    OnAfterShow() {
        this.eKC?.Show(), this._fl?.Show(), this.tKC?.Show(), this.iKC?.Show()
    }
    OnBeforeDestroy() {
        this.Ghh(!0), this.Vk1()
    }
    OnTick(i) {
        if (this.aKC(), this.eKC?.OnTick(i), this._fl?.OnTick(i), this.tKC?.OnTick(i), this.iKC?.OnTick(i), this.rKC)
            for (const e of this.rKC) e.OnRefresh(i, 0);
        var t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        this.GetText(9).SetText(t.SpeedLevel.toString()), this.GetText(7).SetText(t.Score.toString())
    }
    aKC() {
        var i, t, e = this.GetText(5);
        e.IsUIActiveInHierarchy() && (t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.Time, i = Math.floor(t % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute), t = Math.floor(t % TimeUtil_1.TimeUtil.Minute), e.SetText((i < 10 ? "0" : "") + i + ":" + ((t < 10 ? "0" : "") + t)))
    }
    CheckCondition() {
        return !0
    }
    GetDistributeTags() {
        return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInputTag, InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag]
    }
    Fk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name, this)
    }
    Vk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this.Info.Name)
    }
    Ghh(t) {
        var e = InputEnums_1.EInputAction.MaxCount;
        for (let i = 0; i < e; i++) i !== InputEnums_1.EInputAction.跳跃 && i !== InputEnums_1.EInputAction.攀爬 && i !== InputEnums_1.EInputAction.闪避 && ModelManager_1.ModelManager.BattleInputModel.SetInputEnable(i, t, 1)
    }
}
exports.SlidingBlocksView = SlidingBlocksView;
//# sourceMappingURL=SlidingBlocksView.js.map