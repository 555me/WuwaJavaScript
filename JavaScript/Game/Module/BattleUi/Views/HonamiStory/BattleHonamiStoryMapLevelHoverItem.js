"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleHonamiStoryMapLevelHoverItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class HonamiStoryHoverDescItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.GetText(0)
            .SetUIActive(!1)
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevel,
            t = ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevelMap?.get(e),
            i = (t?.PersistMilliseconds ?? 0) * MathUtils_1.MathUtils.MillisecondToSecond,
            t = t?.MonsterEnhanceLevel ?? 0;
        HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryTopTower() ? LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(1), "HonamiStory_PollutionTowerLevelTips", e, t) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), "HonamiStory_PollutionLevelTips", e, i, t)
    }
}
class HonamiStoryHoverInfoItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SGe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UILayoutBase]
        ]
    }
    async OnBeforeStartAsync() {
        this.SGe = new HonamiStoryHoverDescItem, await this.SGe.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())
    }
    OnStart() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "HonamiStory_PollutionLevel")
    }
    OnBeforeShow() {
        this.Refresh()
    }
    Refresh() {
        this.SGe?.Refresh()
    }
}
class BattleHonamiStoryMapLevelHoverItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xKt = void 0, this.$pt = void 0, this.TDe = void 0, this.vOm = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.xKt = new HonamiStoryHoverInfoItem, await this.xKt.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())
    }
    OnStart() {
        var e = this.RootItem;
        e.SetAnchorHAlign(2), e.SetAnchorVAlign(1), e.SetAnchorOffsetX(0), e.SetAnchorOffsetY(0), this.$pt =
            new UiSequencePlayer_1.UiSequencePlayer(e)
    }
    OnBeforeShow() {
        this.$pt.StopPrevSequence(!1, !0), this.$pt.PlaySequencePurely("Start"), this.TDe = TimerSystem_1
            .GameplayTimerSystem.Delay(() => {
                this.TDe = void 0, this.$pt?.StopPrevSequence(!1, !0), this.SetActive(!1), this.vOm?.()
            }, 8e3)
    }
    async OnBeforeHideAsync() {
        this.TDe?.Remove(), this.TDe = void 0, this.$pt.StopPrevSequence(!1, !0), await this.$pt
            ?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    Refresh() {
        this.xKt?.Refresh()
    }
    RegisterOnAutoClose(e) {
        this.vOm = e
    }
}
exports.BattleHonamiStoryMapLevelHoverItem = BattleHonamiStoryMapLevelHoverItem;
//# sourceMappingURL=BattleHonamiStoryMapLevelHoverItem.js.map
