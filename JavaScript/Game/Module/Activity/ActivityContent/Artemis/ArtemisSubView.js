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
        super(...arguments), this.CommonInfoPanel = void 0, this.fIf = !1, this.gIf = 0, this.CIf = (e, t) => {
            "Loop_Stop" === t && (this.LevelSequencePlayer?.StopSequenceByKey("Loop"), this.LevelSequencePlayer?.StopSequenceByKey("Loop_Last"), this.GetItem(11)?.SetUIActive(!this.fIf), this.GetTexture(3)?.SetUIActive(this.fIf)), "Loop_Play" === t && this.LevelSequencePlayer?.PlaySequencePurely(this.fIf ? "Loop_Last" : "Loop"), "Day_Start" === t && (t = this.ActivityBaseData) && 0 < t.GetRewardedIndex && !this.IUf(t.GetRewardedIndex) && (this.LevelSequencePlayer?.PlaySequencePurely("Day" + t.GetRewardedIndex), this.TUf(t.GetRewardedIndex))
        }, this.Jk_ = () => {
            var e = this.ActivityBaseData.GetArtemisDefaultOpenIndex(),
                e = {
                    Data: this.ActivityBaseData,
                    DefaultIndex: e
                };
            UiManager_1.UiManager.OpenView("ArtemisActivityRoleChatView", e)
        }, this.wef = () => {
            var e, t = this.ActivityBaseData;
            void 0 !== t && (e = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisGroupByActivityId(t.GetCacheActivityId), this.gIf = e?.length ?? 0, this.fIf = t.GetRewardedIndex >= this.gIf, this.bUf(t.GetRewardedIndex), this.GetArtText(0)?.SetText("0" + t.GetRewardedIndex), this.GetArtText(1)?.SetText("0" + this.gIf), e = t?.GetCanReceive(), this.CommonInfoPanel?.SetBtnText("FarmGoldEnterText"), this.CommonInfoPanel?.GetFunctional()?.FunctionButton?.SetRedDotVisible(e))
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
        this.RootActor?.OnSequencePlayEvent.Bind(this.CIf), await super.OnBeforeStartAsync(), this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel.SetData(this.ActivityBaseData), this.CommonInfoPanel.SetClickFunc(this.Jk_);
        var e = this.GetItem(2).GetOwner();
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
    bUf(e) {
        var t = this.IUf(e) ? e : e - 1;
        for (let e = 0; e < this.gIf; e++) {
            var i = t > e;
            this.GetItem(4 + e)?.SetAlpha(i ? 1 : 0)
        }
    }
    IUf(e) {
        var t, i = this.ActivityBaseData;
        return !(!i || (i = i.GetCacheActivityId, !(t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstPlayArtemisPlaneAnimMap))) || !t.has(i)) && e <= (t.get(i) ?? 0)
    }
    TUf(e) {
        var t, i = this.ActivityBaseData;
        i && (i = i.GetCacheActivityId, (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstPlayArtemisPlaneAnimMap) ?? new Map).set(i, e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstPlayArtemisPlaneAnimMap, t))
    }
}
exports.ArtemisSubView = ArtemisSubView;
//# sourceMappingURL=ArtemisSubView.js.map