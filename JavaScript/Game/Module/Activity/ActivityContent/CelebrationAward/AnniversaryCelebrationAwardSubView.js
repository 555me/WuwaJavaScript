"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryCelebrationAwardSubView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    AnniversaryCelebrationDefine_1 = require("./AnniversaryCelebrationDefine"),
    CelebrationUtils_1 = require("./CelebrationUtils"),
    AwardPanel_1 = require("./Item/AwardPanel"),
    awardPanelBegin = 2,
    awardPanelEnd = 3;
class AnniversaryCelebrationAwardSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityTimePointRewardData = void 0, this.MWC = [], this.wNe = e => {
            this.ActivityBaseData.Id === e && (this.EWC(), this.Nda())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UITexture]
        ]
    }
    OnSetData() {
        this.ActivityTimePointRewardData = this.ActivityBaseData
    }
    async OnBeforeStartAsync() {
        var t = [];
        for (let e = awardPanelBegin; e <= awardPanelEnd; e++) {
            var i = new AwardPanel_1.AwardPanel;
            this.MWC.push(i), t.push(i.CreateThenShowByActorAsync(this.GetItem(e)
                .GetOwner()))
        }
        await Promise.all(t)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnStart() {
        this.GetText(4)
            .SetText(this.ActivityBaseData.GetTitle());
        var e = CelebrationUtils_1.CelebrationUtils.GetActivityLogo();
        this.SetTextureByPath(e, this.GetTexture(6)), this.gxl(), this.EWC(), this.Nda(), this
            .ActivityTimePointRewardData.SaveClickRedDotState()
    }
    EWC() {
        var t = this.ActivityTimePointRewardData.GetRewardDataList();
        for (let e = 0; e < this.MWC.length; e++) {
            var i = this.MWC[e],
                r = t[e];
            i.SetActivityId(this.ActivityTimePointRewardData.Id), i.Refresh(r)
        }
    }
    IWC(e) {
        return 0 === e ? AnniversaryCelebrationDefine_1.RECEIVE_TIPS_A : AnniversaryCelebrationDefine_1
            .RECEIVE_TIPS_B
    }
    Nda() {
        var t = this.ActivityTimePointRewardData.GetRewardDataList();
        for (let e = 0; e < this.MWC.length; e++) {
            var i = this.MWC[e],
                r = t[e];
            i.RefreshState(r, this.IWC(e))
        }
    }
    gxl() {
        var [e, t] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this
            .ActivityTimePointRewardData);
        this.GetText(1)
            .SetText(t), this.GetItem(0)
            .SetUIActive(e)
    }
    OnTimer(e) {
        this.Nda(), this.gxl()
    }
}
exports.AnniversaryCelebrationAwardSubView = AnniversaryCelebrationAwardSubView;
//# sourceMappingURL=AnniversaryCelebrationAwardSubView.js.map
