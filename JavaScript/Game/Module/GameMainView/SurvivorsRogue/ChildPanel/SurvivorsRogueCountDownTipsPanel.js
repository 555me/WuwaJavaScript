"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCountDownTipsPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    SurvivorsRogueTipsPanelBase_1 = require("./SurvivorsRogueTipsPanelBase"),
    ONE_HUNDRED = 100,
    ELAPSED_ANCHOR_OFFSET_Y = -30,
    COUNT_DOWN_ANCHOR_OFFSET_Y = -100;
class SurvivorsRogueCountDownTipsPanel extends SurvivorsRogueTipsPanelBase_1.SurvivorsRogueTipsPanelBase {
    constructor() {
        super(...arguments), this.mNe = 0, this.H6 = 0, this.HGe = void 0, this.AYt = void 0, this.cKd = void 0,
            this._fe = !1, this.tHd = !1, this.dKd = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIArtText],
            [3, UE.UIArtText],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart(), this.HGe = this.GetText(1), this.HGe.SetUIActive(!1), this.AYt = this.GetArtText(2),
            this.cKd = this.GetItem(4);
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("TextData_NumB1");
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUIArtTextData, (i, t) => {
            i && i.IsValid() ? this.AYt.SetArtTextData(i) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "UiImageSetting", 79,
                "SurvivorsRogueCountDownTipsPanel找不到artTextData: TextData_NumB1")
        }, 100, this.MemoryTag)
    }
    OnBeforeShow() {
        super.OnBeforeShow(), this.tHd = !0
    }
    OnBeforeHide() {
        super.OnBeforeHide(), this.tHd = !1
    }
    ShowTips() {
        this.Show(), this.SequencePlayer.StopPlayingSequence(), this.SequencePlayer.PlayLevelSequenceByName(
            "Start01")
    }
    InitCountDown(i, t) {
        this.mNe = i, this.H6 = 0, this._fe = !0, this.dKd = t, this.cKd.SetAnchorOffsetY(t ?
            ELAPSED_ANCHOR_OFFSET_Y : COUNT_DOWN_ANCHOR_OFFSET_Y), this.HGe.SetText("")
    }
    OnTick(i) {
        this.tHd && this._fe && (this.dKd ? this.fKd(i) : this.gKd(i))
    }
    fKd(i) {
        var t = this.H6,
            i = (t += i * TimeUtil_1.TimeUtil.Millisecond, this.H6 = t, Math.floor(t / TimeUtil_1.TimeUtil
                .Minute)),
            i = (i < 10 ? "0" : "") + i,
            s = Math.floor(t % TimeUtil_1.TimeUtil.Minute),
            s = (s < 10 ? "0" : "") + s,
            t = Math.floor((t - Math.floor(t)) * ONE_HUNDRED);
        this.AYt.SetText(i + `:${s}:` + ((t < 10 ? "0" : "") + t))
    }
    gKd(i) {
        var t = this.mNe;
        t <= 0 ? (this.AYt.SetText("0s"), this._fe = !1) : (this.AYt.SetText(Math.floor(t) + "s"), t -= i *
            TimeUtil_1.TimeUtil.Millisecond, this.mNe = t)
    }
}
exports.SurvivorsRogueCountDownTipsPanel = SurvivorsRogueCountDownTipsPanel;
//# sourceMappingURL=SurvivorsRogueCountDownTipsPanel.js.map
