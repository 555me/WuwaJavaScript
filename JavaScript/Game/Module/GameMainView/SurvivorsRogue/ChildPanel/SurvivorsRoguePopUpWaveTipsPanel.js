"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRoguePopUpWaveTipsPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SurvivorsRogueController_1 = require("../../../SurvivorsRogue/SurvivorsRogueController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SurvivorsRogueWavePointItem_1 = require("../ChildItem/SurvivorsRogueWavePointItem"),
    WAVE_POINT_COUNT = 12,
    WAVE_POINT_START_INDEX = 6,
    WAVE_POINT_MOVE_SPEED = .25;
class SurvivorsRoguePopUpWaveTipsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Xbd = void 0, this.$pt = void 0, this.Ybd = new Array(WAVE_POINT_COUNT), this
            ._fe = !1, this.Zbd = 0, this.eRd = 0, this.tHd = !1, this.$An = e => {
                "TipsShow" === e ? (ModelManager_1.ModelManager.SurvivorsRogueModel.IsEndlessWave &&
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .SurvivorsRogueShowEndlessWaveTips), ModelManager_1.ModelManager.SurvivorsRogueModel
                    .IsBonusWave && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .SurvivorsRogueShowBonusWaveTips)) : "MoveLeft" === e && (this._fe = !0, this.Zbd =
                    this.eRd)
            }, this.FQe = e => {
                "SurvivorsRogueExitView" === e && this.$pt.PauseSequence()
            }, this.$Ge = e => {
                "SurvivorsRogueExitView" === e && this.$pt.ResumeSequence()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var t = new SurvivorsRogueWavePointItem_1.SurvivorsRogueWavePointItem,
            i = (await (this.Ybd[0] = t)
                .CreateByActorAsync(this.GetItem(1)
                    .GetOwner()), this.eRd = t.GetRootItem()
                .GetWidth(), this.GetItem(0)),
            s = [];
        for (let e = 1; e < WAVE_POINT_COUNT; e++) {
            var r = new SurvivorsRogueWavePointItem_1.SurvivorsRogueWavePointItem;
            this.Ybd[e] = r, s.push(r.CreateByActorAsync(LguiUtil_1.LguiUtil.CopyItem(t.GetRootItem(), i)
                .GetOwner()))
        }
        await Promise.all(s)
    }
    OnStart() {
        super.OnStart(), this.Xbd = this.GetText(2), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(
            this.GetRootItem()), this.$pt.BindSequenceCloseEvent(e => {
            "Start" === e ? this.$pt.PlayOrReplaySequenceByName("Close") : "Close" === e && (this.Ybd[
                    WAVE_POINT_START_INDEX].PlayResetSequence(), SurvivorsRogueController_1
                .SurvivorsRogueController.RequestEnterStep("Prepare"))
        })
    }
    OnBeforeShow() {
        this.OnAddEventListener(), this.tHd = !0
    }
    OnBeforeHide() {
        this.OnRemoveEventListener(), this.tHd = !1
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    ShowWaveTips() {
        this.Show(), this.InitWavePointItem(), this.Xbd.SetText(ModelManager_1.ModelManager.SurvivorsRogueModel
            .CurWaveNum.toString()), this.$pt.PlayOrReplaySequenceByName("Start")
    }
    InitWavePointItem() {
        var t = ModelManager_1.ModelManager.SurvivorsRogueModel.CurWaveNum - 1,
            i = Math.max(0, WAVE_POINT_START_INDEX - t);
        let s = 0;
        for (let e = 0; e < WAVE_POINT_COUNT; e++) {
            var r, n = this.Ybd[e];
            e < i ? n.Hide() : ((r = t + s - (WAVE_POINT_START_INDEX - i)) >= ModelManager_1.ModelManager
                .SurvivorsRogueModel.MaxWaveNum ? n.Hide() : n.SetState(ModelManager_1.ModelManager
                    .SurvivorsRogueModel.WaveTypeArray[r]), n.GetRootItem()
                .SetAnchorOffsetX(this.eRd * (i - WAVE_POINT_START_INDEX + s + 1)), s++)
        }
    }
    OnTick(e) {
        if (this.tHd && this._fe) {
            let t = WAVE_POINT_MOVE_SPEED * e;
            this.Zbd - t < 0 && (t = this.Zbd), this.Zbd -= t, this.Zbd <= 0 && (this._fe = !1, this.Ybd[
                WAVE_POINT_START_INDEX].PlayBubbleSequence());
            for (let e = 0; e < WAVE_POINT_COUNT; e++) {
                var i = this.Ybd[e];
                i.GetRootItem()
                    .SetAnchorOffsetX(i.GetRootItem()
                        .GetAnchorOffsetX() - t)
            }
        }
    }
}
exports.SurvivorsRoguePopUpWaveTipsPanel = SurvivorsRoguePopUpWaveTipsPanel;
//# sourceMappingURL=SurvivorsRoguePopUpWaveTipsPanel.js.map
