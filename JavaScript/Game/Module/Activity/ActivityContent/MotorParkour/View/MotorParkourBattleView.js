"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourBattleView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    MissionPanel_1 = require("../../../../BattleUi/Views/BattleChildViewPanel/MissionPanel"),
    MotorParkourMapItem_1 = require("./Item/MotorParkourMapItem"),
    MotorParkourRankPanel_1 = require("./Item/MotorParkourRankPanel");
class MotorParkourBattleView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.m_i = void 0, this.Jjs = void 0, this.Xut = void 0, this.abf = void 0, this
            .hbf = (e, t) => {
                e = this.m_i.GetLapRankList(e, t);
                this.abf.RefreshRankList(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorParkourFinishLap, this.hbf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorParkourFinishLap, this.hbf)
    }
    async OnBeforeStartAsync() {
        this.m_i = this.OpenParam;
        var e = [],
            e = (this.Jjs = new MotorParkourMapItem_1.MotorParkourMapItem(this.m_i), e.push(this.Jjs
                    .CreateThenShowByActorAsync(this.GetItem(0)
                        .GetOwner())), this.Xut = new MissionPanel_1.MissionPanel, this.Xut.OpenParam = 5, e
                .push(this.Xut.CreateThenShowByResourceIdAsync("UiItem_Mission", this.GetItem(1))), this.abf =
                new MotorParkourRankPanel_1.MotorParkourRankPanel, this.abf.SetUiActive(!1), e.push(this.abf
                    .CreateByActorAsync(this.GetItem(2)
                        .GetOwner())), await Promise.all(e), ModelManager_1.ModelManager.BattleUiModel
                .ChildViewData.SetChildrenVisible(18, [5], !1), ModelManager_1.ModelManager.InstanceDungeonModel
                .GetInstanceDungeonInfo()
                ?.Tree);
        e && (e.SetTrack(!1), e.SetTrack(!0))
    }
    OnTick(e) {
        this.Xut.OnTickBattleChildViewPanel(e), this.Jjs.UpdatePlayerPosition()
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(18, [5], !0), this.Xut
        .Reset()
    }
}
exports.MotorParkourBattleView = MotorParkourBattleView;
//# sourceMappingURL=MotorParkourBattleView.js.map
