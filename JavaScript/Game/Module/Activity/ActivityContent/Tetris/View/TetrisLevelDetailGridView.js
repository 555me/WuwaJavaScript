"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisLevelDetailGridView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityTetrisController_1 = require("../Activity/ActivityTetrisController"),
    TerisDefine_1 = require("../TerisDefine");
class TetrisLevelDetailGridView extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Rbg = void 0, this.aui = !1, this.HpC = () => {
            this.DSC(), this.Oqe()
        }, this.Lbg = e => {
            this.Rbg && ActivityTetrisController_1.ActivityTetrisController.GetTetrisData() && (UiManager_1
                .UiManager.GetViewByName("TetrisLevelDetailView")
                .ChangeDifficultyIndex(this.Rbg.Mode), 1 === e) && this.SetClickRedDotState()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Lbg]
        ]
    }
    OnStart() {
        this.AddEventListener()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTetrisChallengeStateUpdate, this.HpC)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTetrisChallengeStateUpdate, this.HpC)
    }
    Refresh(e, t, i) {
        this.Rbg = e, this.mGe(), this.DSC()
    }
    GetChallengeDifficulty() {
        if (this.Rbg) return this.Rbg.Mode
    }
    DSC() {
        var e, t = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        t && this.Rbg && (e = t.CheckPreChallengeComplete(this.Rbg.Id), t = t.CheckChallengeComplete(this.Rbg
                .Id), this.GetItem(2)
            ?.SetUIActive(!e), this.GetItem(4)
            ?.SetUIActive(t))
    }
    mGe() {
        var e = 0 === this.Rbg?.Mode ? "Tetristext_06" : "Tetristext_07";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
    SetToggleActive(e) {
        this.aui = e, this.Oqe(), this.SetClickRedDotState()
    }
    Oqe() {
        if (ActivityTetrisController_1.ActivityTetrisController.GetTetrisData() && this.Rbg) {
            let e = 0;
            this.aui && (e = 1), this.GetExtendToggle(0)
                ?.SetToggleState(e)
        }
    }
    SetClickRedDotState() {
        var e = ActivityTetrisController_1.ActivityTetrisController.ActivityId;
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(e, TerisDefine_1.TETRIS_REDPOINT_KEY, this
            .Rbg.Id, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, e)
    }
    OnBeforeDestroy() {
        this.RemoveEventListener()
    }
}
exports.TetrisLevelDetailGridView = TetrisLevelDetailGridView;
//# sourceMappingURL=TetrisLevelDetailGridView.js.map
