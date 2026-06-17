"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisSubView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
class ArtemisSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.CommonInfoPanel = void 0, this.LIf = !1, this.PIf = 0, this.AIf = (e, t) => {
            "Loop_Stop" === t && (this.LevelSequencePlayer?.StopSequenceByKey("Loop"), this
                    .LevelSequencePlayer?.StopSequenceByKey("Loop_Last"), this.GetItem(11)
                    ?.SetUIActive(!this.LIf), this.GetTexture(3)
                    ?.SetUIActive(this.LIf)), "Loop_Play" === t && this.LevelSequencePlayer
                ?.PlaySequencePurely(this.LIf ? "Loop_Last" : "Loop"), "Day_Start" === t && (t = this
                    .ActivityBaseData) && 0 < t.GetRewardedIndex && !this.TUf(t.GetRewardedIndex) && (this
                    .LevelSequencePlayer?.PlaySequencePurely("Day" + t.GetRewardedIndex), this.bUf(t
                        .GetRewardedIndex))
        }, this.Jk_ = () => {
            var e = this.ActivityBaseData.GetArtemisDefaultOpenIndex(),
                e = {
                    Data: this.ActivityBaseData,
                    DefaultIndex: e
                };
            UiManager_1.UiManager.OpenView("ArtemisActivityRoleChatView", e)
        }, this.wef = () => {
            var e, t = this.ActivityBaseData;
            void 0 !== t && (e = ConfigManager_1.ConfigManager.ArtemisActivityConfig
                ?.GetArtemisGroupByActivityId(t.GetCacheActivityId), this.PIf = e?.length ?? 0, this
                .LIf = t.GetRewardedIndex >= this.PIf, this.wUf(t.GetRewardedIndex), this.GetArtText(0)
                ?.SetText("0" + t.GetRewardedIndex), this.GetArtText(1)
                ?.SetText("0" + this.PIf), e = t?.GetCanReceive(), this.CommonInfoPanel?.SetBtnText(
                    "FarmGoldEnterText"), this.CommonInfoPanel?.GetFunctional()
                ?.FunctionButton?.SetRedDotVisible(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIArtText],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf), await super.OnBeforeStartAsync(), this
            .CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel
            .SetData(this.ActivityBaseData), this.CommonInfoPanel.SetClickFunc(this.Jk_);
        var e = this.GetItem(2)
            .GetOwner();
        await this.CommonInfoPanel.CreateThenShowByActorAsync(e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnArtemisStateRefresh, this.wef)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnArtemisStateRefresh, this.wef)
    }
    OnBeforeShow() {
        this.wef()
    }
    OnBeforeDestroy() {
        this.RootActor?.OnSequencePlayEvent.Unbind()
    }
    wUf(e) {
        var t = this.TUf(e) ? e : e - 1;
        for (let e = 0; e < this.PIf; e++) {
            var i = t > e;
            this.GetItem(4 + e)
                ?.SetAlpha(i ? 1 : 0)
        }
    }
    TUf(e) {
        var t, i = this.ActivityBaseData;
        return !(!i || (i = i.GetCacheActivityId, !(t = LocalStorage_1.LocalStorage.GetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.FirstPlayArtemisPlaneAnimMap))) || !t.has(i)) &&
            e <= (t.get(i) ?? 0)
    }
    bUf(e) {
        var t, i = this.ActivityBaseData;
        i && (i = i.GetCacheActivityId, (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.FirstPlayArtemisPlaneAnimMap) ?? new Map)
            .set(i, e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .FirstPlayArtemisPlaneAnimMap, t))
    }
}
exports.ArtemisSubView = ArtemisSubView;
//# sourceMappingURL=ArtemisSubView.js.map
