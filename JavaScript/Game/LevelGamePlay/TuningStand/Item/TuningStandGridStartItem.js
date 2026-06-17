"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TuningStandGridStartItem = void 0;
const UE = require("ue"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LongPressButtonItem_1 = require("../../../Module/Common/Button/LongPressButtonItem"),
    LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer"),
    TuningStandGridBase_1 = require("./TuningStandGridBase");
class TuningStandGridStartItem extends TuningStandGridBase_1.TuningStandGridBase {
    constructor() {
        super(...arguments), this.jAe = void 0, this.SequencePlayer = void 0, this.OnToggleHover = () => {
            2 === ModelManager_1.ModelManager.TuningStandModel.OnHover(this.Data) && (this.GetItem(4)
                ?.SetUIActive(!0), ModelManager_1.ModelManager.TuningStandModel.TryStartBubbleFlow(
                    IAction_1.ETuningStandBubbleTriggerType.InvalidLink))
        }, this.OnToggleUnHover = () => {
            this.GetItem(4)
                ?.SetUIActive(!1)
        }, this.OnTogglePress = () => {
            ModelManager_1.ModelManager.TuningStandModel.OnPress(this.Data), this.OnRefreshGrid()
        }, this.OnToggleRelease = () => {
            this.GetItem(4)
                ?.SetUIActive(!1), ModelManager_1.ModelManager.TuningStandModel.OnRelease(this.Data)
        }, this.OnToggleCancel = () => {
            this.GetItem(4)
                ?.SetUIActive(!1), ModelManager_1.ModelManager.TuningStandModel.OnRelease(this.Data)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(2)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1), this.InitLongPress(), this.InitGrid()
    }
    OnResetGrid() {
        this.ZBu()
    }
    InitGrid() {
        this.CurSelected = !1;
        var t = this.GridType === IAction_1.ETuningStandGridType.Start1;
        this.GetItem(0)
            ?.SetUIActive(!t), this.GetItem(1)
            ?.SetUIActive(t)
    }
    OnRefreshGrid() {
        var t;
        ModelManager_1.ModelManager.TuningStandModel.GetIsPressing() ? (t = ModelManager_1.ModelManager
                .TuningStandModel.GetCurIndex(), ModelManager_1.ModelManager.TuningStandModel.GetGridList()[t]
                .GetCurGridState()
                .State !== this.Data.StaticState.State || this.CurSelected || (this.CurSelected = !0, this
                .ZBu(), this.SequencePlayer.PlayOrReplaySequenceByName("Drag"))) : this.CurSelected ||
            void 0 === this.Data.StaticState.Next ? this.CurSelected && void 0 === this.Data.StaticState.Next &&
            (this.CurSelected = !1, this.ZBu(), this.SequencePlayer.PlayOrReplaySequenceByName("Unfold")) : (
                this.CurSelected = !0, this.ZBu(), this.SequencePlayer.PlayOrReplaySequenceByName("Drag"))
    }
    InitLongPress() {
        this.jAe = new LongPressButtonItem_1.LongPressButtonItem(void 0, 1, void 0), this.jAe.Initialize(this
                .GetExtendToggle(5), void 0, this.OnTogglePress, this.OnToggleRelease, this.OnToggleCancel),
            this.GetExtendToggle(5)
            .OnHover.Add(this.OnToggleHover), this.GetExtendToggle(5)
            .OnUnHover.Add(this.OnToggleUnHover)
    }
    ZBu() {
        this.SequencePlayer?.IsPlayingSequence("Drag") && this.SequencePlayer.StopSequenceByKey("Drag", !1),
            this.SequencePlayer?.IsPlayingSequence("Unfold") && this.SequencePlayer.StopSequenceByKey("Unfold",
                !1), this.SequencePlayer?.IsPlayingSequence("UnLoop") && this.SequencePlayer.StopSequenceByKey(
                "UnLoop", !1), this.SequencePlayer?.IsPlayingSequence("Loop") && this.SequencePlayer
            .StopSequenceByKey("Loop", !1)
    }
    PlayInAnim(t) {
        this.SequencePlayer?.PlayOrReplaySequenceByName("In", !0, t / 10 + 1)
    }
    StartRevolving() {
        this.ZBu(), this.SequencePlayer?.PlayLevelSequenceByName("Up")
    }
}
exports.TuningStandGridStartItem = TuningStandGridStartItem;
//# sourceMappingURL=TuningStandGridStartItem.js.map
