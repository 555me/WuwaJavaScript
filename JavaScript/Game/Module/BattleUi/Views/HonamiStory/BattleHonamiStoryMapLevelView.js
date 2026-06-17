"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleHonamiStoryMapLevelView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil"),
    BattleVisibleChildView_1 = require("../BattleChildView/BattleVisibleChildView"),
    BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer"),
    BattleHonamiStoryMapLevelHoverItem_1 = require("./BattleHonamiStoryMapLevelHoverItem"),
    BAR_MAX_FILL = .186,
    BAR_MIN_YAW = 10,
    BAR_MAX_YAW = 76;
class BattleHonamiStoryMapLevelView extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.cie = Rotator_1.Rotator.Create(), this.G2e = 0, this.tnm = void 0, this.Oml =
            void 0, this.qbi = 0, this.f_a = void 0, this.sWm = () => {
                this.rnm(!0)
            }, this.inm = () => {
                this.rnm(), this.f_a?.Refresh()
            }, this.RQe = (e, t) => {
                10114 === e && t && (this.SetVisible(1, !0), this.avm())
            }, this.kqe = e => {
                this.f_a?.SetActive(e)
            }, this.vOm = () => {
                var e = this.GetExtendToggle(9);
                e && (1 === e.GetToggleState() ? e.SetToggleState(0, !0) : e.SetToggleState(1, !0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [9, this.kqe]
        ]
    }
    async OnBeforeStartAsync() {
        this.f_a = new BattleHonamiStoryMapLevelHoverItem_1.BattleHonamiStoryMapLevelHoverItem, this.f_a
            .RegisterOnAutoClose(this.vOm), await this.f_a.CreateByResourceIdAsync("UiItem_HoverTipsC", this
                .GetItem(8))
    }
    Initialize(e) {
        super.Initialize(e), this.InitChildType(4), this.Oml = new BattleUiTweenAnimPlayer_1
            .BattleUiTweenAnimPlayer, this.Oml.InitTweenAnim(6, this.GetItem(6)), this.Oml.InitTweenAnim(7, this
                .GetItem(7)), this.sWm(), this.Ore(), ModelManager_1.ModelManager.FunctionModel.IsOpen(10114) ||
            (this.SetVisible(1, !1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet,
                this.RQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this
                .RQe))
    }
    Reset() {
        this.kre(), this.tnm?.Remove(), this.tnm = void 0, this.Oml?.Clear(), this.Oml = void 0, super.Reset()
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryInstInfoUpdate, this.sWm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryPollutionUpdate, this.inm)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryInstInfoUpdate, this.sWm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryPollutionUpdate, this.inm),
            this.avm()
    }
    avm() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe), EventSystem_1.EventSystem
            .Has(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe)
    }
    rnm(e = !1) {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevel,
            i = ModelManager_1.ModelManager.HonamiStoryModel.PollutionMaxLevel,
            i = 0 < i && t === i,
            s = i ? 2 : this.onm(t),
            e = (!e && s === this.G2e || (this.nnm(s), this.G2e = s), "#ffffff"),
            s = (this.GetSprite(0)
                .SetColor(UE.Color.FromHex(i ? "#a02649" : e)), this.GetTexture(1)
                .SetColor(UE.Color.FromHex(i ? "#f54667" : e)), this.GetText(4)
                .SetText(i ? "Max" : t.toString()), this.Oml && t > this.qbi && (this.Oml.PlayTweenAnim(6),
                i) && this.Oml.PlayTweenAnim(7), this.qbi = t, HonamiStoryUtil_1.HonamiStoryUtil
                .CheckInHonamiStoryTopTower());
        i || s ? (this.tnm?.Remove(), this.tnm = void 0, e = i ? BAR_MAX_YAW : BAR_MIN_YAW, t = i ?
            BAR_MAX_FILL : 0, this.cie.Set(0, e, 0), this.GetSprite(2)
            .SetFillAmount(t), this.GetItem(3)
            .SetUIRelativeRotation(this.cie.ToUeRotator())) : this.tnm || (this.tnm = TimerSystem_1
            .GameplayTimerSystem.Forever(() => {
                var e = ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevel,
                    t = ModelManager_1.ModelManager.HonamiStoryModel.PollutionStarTime,
                    t = 0 < t ? TimeUtil_1.TimeUtil.GetServerStopTimeStamp() - t : 0,
                    e = ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevelMap?.get(e)
                    ?.PersistMilliseconds ?? 1,
                    i = MathUtils_1.MathUtils.RangeClamp(t, 0, e, 0, BAR_MAX_FILL);
                this.cie.Set(0, MathUtils_1.MathUtils.RangeClamp(t, 0, e, BAR_MIN_YAW, BAR_MAX_YAW), 0),
                    this.GetSprite(2)
                    .SetFillAmount(i), this.GetItem(3)
                    .SetUIRelativeRotation(this.cie.ToUeRotator())
            }, 500))
    }
    nnm(e) {
        let t = "",
            i = "";
        i = 0 === e ? (t = "#bbf0b4", "#ffffff") : 1 === e ? (t = "#e9ce83", "#fff6c9") : (t = "#f54667",
            "#f51818");
        var e = UE.Color.FromHex(t),
            s = UE.Color.FromHex(i);
        this.GetSprite(2)
            .SetColor(e), this.GetText(4)
            .SetColor(e), this.GetTexture(5)
            .SetColor(s)
    }
    onm(e) {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.PollutionWarningLevel,
            i = ModelManager_1.ModelManager.HonamiStoryModel.PollutionDangerLevel;
        return 0 < i && i <= e ? 2 : 0 < t && t <= e ? 1 : 0
    }
}
exports.BattleHonamiStoryMapLevelView = BattleHonamiStoryMapLevelView;
//# sourceMappingURL=BattleHonamiStoryMapLevelView.js.map
